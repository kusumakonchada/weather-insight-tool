import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "../types";
import { getWeatherDescription } from "./weatherService";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateWeatherInsights = async (weather: WeatherData, location: string): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) {
    return "AI Insights are unavailable without an API key.";
  }

  const currentDesc = getWeatherDescription(weather.current.weatherCode);
  const forecastSummary = weather.daily.time.slice(0, 3).map((time, i) => {
    return `${time}: ${getWeatherDescription(weather.daily.weatherCode[i])}, High: ${weather.daily.temperature2mMax[i]}°C, Low: ${weather.daily.temperature2mMin[i]}°C`;
  }).join('\n');

  const prompt = `
    You are SkySage, a helpful AI weather assistant. 
    Analyze the following weather data for ${location} and provide a concise, friendly insight.
    
    Current Conditions:
    - Temperature: ${weather.current.temperature}°C
    - Condition: ${currentDesc}
    - Humidity: ${weather.current.humidity}%
    - Wind: ${weather.current.windSpeed} km/h
    
    3-Day Forecast:
    ${forecastSummary}
    
    Provide insights in 3-4 bullet points covering:
    1. What to wear today.
    2. Any activities that might be affected.
    3. Health/Safety tips (UV, pollen, hydration, etc. - based on typical expectations for this weather).
    
    Keep it professional yet conversational.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while generating AI insights.";
  }
};
