import React, { useState, useEffect } from 'react';
import { Cloud, Loader2, Thermometer, Droplets, Wind, Search as SearchIcon, Navigation } from 'lucide-react';
import { fetchWeather } from './services/weatherService';
import { WeatherData, GeocodingResult } from './types';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import ForecastChart from './components/ForecastChart';
import ForecastCards from './components/ForecastCards';
import AIInsights from './components/AIInsights';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [currentLocation, setCurrentLocation] = useState<GeocodingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Default to London if no geolocation
  useEffect(() => {
    handleSearch({
      name: 'London',
      latitude: 51.5074,
      longitude: -0.1278,
      country: 'United Kingdom'
    });
  }, []);

  const handleSearch = async (loc: GeocodingResult) => {
    setLoading(true);
    setError(null);
    setCurrentLocation(loc);
    try {
      const data = await fetchWeather(loc.latitude, loc.longitude);
      setWeather(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        handleSearch({
          name: 'Your Location',
          latitude,
          longitude,
          country: ''
        });
      },
      (err) => {
        setLoading(false);
        setError('Unable to retrieve your location.');
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-blue-100">
      <header className="bg-white border-b border-gray-100 py-6 px-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Cloud className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">SkySage</h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Weather Intelligence</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <SearchBar onSelectLocation={handleSearch} />
            <button 
              onClick={useCurrentLocation}
              className="p-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm text-blue-500"
              title="Use current location"
            >
              <Navigation className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-2xl mb-6 flex items-center justify-between"
            >
              <span className="text-sm font-medium">{error}</span>
              <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">×</button>
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
            <p className="text-gray-400 font-medium animate-pulse">Gathering atmospheric data...</p>
          </div>
        ) : weather && currentLocation ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-8">
              <CurrentWeather 
                weather={weather} 
                locationName={currentLocation.name} 
              />
              <ForecastChart hourly={weather.hourly} />
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">7-Day Forecast</h3>
                <ForecastCards daily={weather.daily} />
              </div>
            </div>
            
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <AIInsights weather={weather} locationName={currentLocation.name} />
                
                <div className="mt-8 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Astronomy</h4>
                  <div className="flex justify-between items-center py-3 border-b border-gray-50">
                    <span className="text-sm text-gray-500">Sunrise</span>
                    <span className="font-mono text-sm font-semibold">{format(new Date(weather.daily.sunrise[0]), 'HH:mm')}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm text-gray-500">Sunset</span>
                    <span className="font-mono text-sm font-semibold">{format(new Date(weather.daily.sunset[0]), 'HH:mm')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <footer className="max-w-7xl mx-auto p-8 mt-12 border-t border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400">
          <p className="text-xs font-medium uppercase tracking-widest">© 2026 SkySage Interactive</p>
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-blue-500 transition-colors">Documentation</a>
            <a href="#" className="hover:text-blue-500 transition-colors">API Reference</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
