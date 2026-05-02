import React from 'react';
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, Wind, Droplets } from 'lucide-react';
import { WeatherData } from '../types';
import { getWeatherDescription } from '../services/weatherService';
import { motion } from 'motion/react';

interface CurrentWeatherProps {
  weather: WeatherData;
  locationName: string;
}

const getWeatherIcon = (code: number, isDay: boolean) => {
  const size = 64;
  const className = "text-blue-500";
  
  if (code === 0) return <Sun size={size} className="text-yellow-400" />;
  if (code <= 3) return <Cloud size={size} className="text-gray-400" />;
  if (code === 45 || code === 48) return <CloudFog size={size} className="text-gray-300" />;
  if (code <= 55) return <CloudDrizzle size={size} className="text-blue-300" />;
  if (code <= 65) return <CloudRain size={size} className="text-blue-500" />;
  if (code <= 77) return <CloudSnow size={size} className="text-blue-100" />;
  if (code <= 82) return <CloudRain size={size} className="text-blue-600" />;
  if (code <= 86) return <CloudSnow size={size} className="text-blue-200" />;
  if (code >= 95) return <CloudLightning size={size} className="text-purple-500" />;
  
  return <Sun size={size} className="text-yellow-400" />;
};

export default function CurrentWeather({ weather, locationName }: CurrentWeatherProps) {
  const { current } = weather;
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-1">Current Weather</h2>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{locationName}</h1>
          <p className="text-lg text-gray-500 font-medium">{getWeatherDescription(current.weatherCode)}</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="p-4 bg-gray-50 rounded-2xl">
            {getWeatherIcon(current.weatherCode, current.isDay)}
          </div>
          <div className="text-right">
            <span className="text-6xl font-light text-gray-900">{Math.round(current.temperature)}°</span>
            <div className="text-sm text-gray-400 font-mono mt-1">Celsius</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 pt-8 border-top border-gray-50">
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
          <Wind className="text-gray-400 w-5 h-5" />
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Wind</div>
            <div className="font-mono text-gray-900">{current.windSpeed} km/h</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
          <Droplets className="text-gray-400 w-5 h-5" />
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Humidity</div>
            <div className="font-mono text-gray-900">{current.humidity}%</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
          <Sun className="text-gray-400 w-5 h-5" />
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">High/Low</div>
            <div className="font-mono text-gray-900">
              {Math.round(weather.daily.temperature2mMax[0])}° / {Math.round(weather.daily.temperature2mMin[0])}°
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
