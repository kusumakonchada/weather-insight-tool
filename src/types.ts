export interface WeatherData {
  current: {
    temperature: number;
    windSpeed: number;
    windDirection: number;
    weatherCode: number;
    humidity: number;
    isDay: boolean;
    time: string;
  };
  hourly: {
    time: string[];
    temperature2m: number[];
    precipitationProbability: number[];
  };
  daily: {
    time: string[];
    weatherCode: number[];
    temperature2mMax: number[];
    temperature2mMin: number[];
    sunrise: string[];
    sunset: string[];
  };
}

export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}
