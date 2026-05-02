import React from 'react';
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from 'lucide-react';
import { WeatherData } from '../types';
import { getWeatherDescription } from '../services/weatherService';
import { format } from 'date-fns';
import { motion } from 'motion/react';

interface ForecastCardsProps {
  daily: WeatherData['daily'];
}

const getWeatherIcon = (code: number) => {
  const size = 24;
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

export default function ForecastCards({ daily }: ForecastCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 mt-6">
      {daily.time.map((time, i) => (
        <motion.div
          key={time}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:border-blue-200 hover:shadow-md transition-all cursor-default"
        >
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            {i === 0 ? 'Today' : format(new Date(time), 'EEE')}
          </div>
          <div className="py-2">
            {getWeatherIcon(daily.weatherCode[i])}
          </div>
          <div className="text-sm font-medium text-gray-900">
            {Math.round(daily.temperature2mMax[i])}°
          </div>
          <div className="text-[10px] text-gray-400 font-mono">
            {Math.round(daily.temperature2mMin[i])}°
          </div>
        </motion.div>
      ))}
    </div>
  );
}
