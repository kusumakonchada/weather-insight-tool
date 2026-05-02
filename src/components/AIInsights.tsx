import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, RefreshCcw } from 'lucide-react';
import { WeatherData } from '../types';
import { generateWeatherInsights } from '../services/geminiService';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface AIInsightsProps {
  weather: WeatherData;
  locationName: string;
}

export default function AIInsights({ weather, locationName }: AIInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getInsights = async () => {
    setIsLoading(true);
    try {
      const res = await generateWeatherInsights(weather, locationName);
      setInsights(res);
    } catch (error) {
      console.error(error);
      setInsights("Unable to load insights.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getInsights();
  }, [weather, locationName]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-gray-900 rounded-3xl p-6 shadow-xl text-white h-full border border-gray-800"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="text-blue-400 w-5 h-5" />
          <h3 className="text-sm font-semibold uppercase tracking-widest text-blue-400 text-opacity-80">AI Insights</h3>
        </div>
        <button 
          onClick={getInsights}
          disabled={isLoading}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 disabled:opacity-50"
        >
          <RefreshCcw className={cn("w-4 h-4", isLoading && "animate-spin")} />
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400 gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          <p className="text-sm animate-pulse">SkySage is analyzing conditions...</p>
        </div>
      ) : (
        <div className="prose prose-invert max-w-none prose-sm">
          <div className="whitespace-pre-wrap leading-relaxed text-gray-300">
            {insights}
          </div>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-gray-800 text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
        Powered by Gemini AI Engine
      </div>
    </motion.div>
  );
}
