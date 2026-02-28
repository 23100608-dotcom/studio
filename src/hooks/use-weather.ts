"use client";

import { useState, useCallback, useEffect } from 'react';
import { WeatherData, Coordinates } from '@/lib/weather/types';
import { createWeatherService } from '@/lib/weather/factory';

const weatherService = createWeatherService();

export function useWeather() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchByCoords = useCallback(async (coords: Coordinates) => {
    setLoading(true);
    setError(null);
    try {
      const weather = await weatherService.getCurrentWeather(coords);
      setData(weather);
    } catch (err) {
      setError("Failed to fetch hyper-local weather. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCity = useCallback(async (city: string) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const weather = await weatherService.searchByCity(city);
      setData(weather);
    } catch (err) {
      setError(`Could not find weather for "${city}".`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchByCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (err) => {
        setLoading(false);
        setError("Location access denied. Please search manually.");
        console.warn(err);
      }
    );
  }, [fetchByCoords]);

  return {
    data,
    loading,
    error,
    detectLocation,
    fetchByCity
  };
}