"use client";

import { useEffect, useState } from 'react';
import { useWeather } from '@/hooks/use-weather';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, Search, Navigation, Droplets, Wind, Thermometer, RefreshCw } from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import { DataPoint } from './DataPoint';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function WeatherDashboard() {
  const { data, loading, error, detectLocation, fetchByCity } = useWeather();
  const [cityInput, setCityInput] = useState("");

  useEffect(() => {
    detectLocation();
  }, [detectLocation]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (cityInput.trim()) {
      fetchByCity(cityInput);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/40 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
        <form onSubmit={handleSearch} className="flex w-full md:max-w-md gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search city..." 
              className="pl-9 h-11 bg-white/80 border-white/50 focus:bg-white transition-all rounded-xl"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="rounded-xl h-11 px-6 shadow-md hover:shadow-lg transition-all">
            Search
          </Button>
        </form>

        <Button 
          variant="outline" 
          onClick={detectLocation}
          className="w-full md:w-auto flex items-center gap-2 h-11 rounded-xl bg-white/80 border-white/50 hover:bg-white shadow-sm"
          disabled={loading}
        >
          {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4 text-accent" />}
          Locate Me
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="rounded-xl bg-red-50/50 border-red-100">
          <AlertTitle className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location Issue
          </AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {loading && !data && (
        <Card className="border-none shadow-xl bg-white/60 backdrop-blur-md rounded-3xl overflow-hidden">
          <CardContent className="p-12 space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-48" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
            </div>
          </CardContent>
        </Card>
      )}

      {data && (
        <Card className="border-none shadow-2xl bg-white/70 backdrop-blur-xl rounded-[2rem] overflow-hidden transition-all duration-500">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <WeatherIcon condition={data.condition} size={200} strokeWidth={1} />
          </div>
          
          <CardHeader className="text-center pt-12 pb-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-semibold mb-6">
              <MapPin className="h-4 w-4 text-accent" />
              {data.locationName}
            </div>
            
            <div className="flex flex-col items-center">
              <WeatherIcon condition={data.condition} size={84} strokeWidth={1.5} className="mb-4 drop-shadow-sm" />
              <div className="flex items-start">
                <span className="text-8xl font-black text-primary tracking-tighter tabular-nums">
                  {Math.round(data.temperature)}
                </span>
                <span className="text-4xl font-bold text-primary/60 mt-4">°C</span>
              </div>
              <p className="text-2xl font-medium text-muted-foreground capitalize mt-2">{data.description}</p>
            </div>
          </CardHeader>

          <CardContent className="p-8 pb-12 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <DataPoint 
                icon={<Thermometer className="h-5 w-5" />}
                label="Feels Like"
                value={Math.round(data.feelsLike)}
                unit="°C"
              />
              <DataPoint 
                icon={<Droplets className="h-5 w-5" />}
                label="Humidity"
                value={data.humidity}
                unit="%"
              />
              <DataPoint 
                icon={<Wind className="h-5 w-5" />}
                label="Wind Speed"
                value={data.windSpeed}
                unit=" km/h"
              />
              <DataPoint 
                icon={<RefreshCw className="h-5 w-5" />}
                label="Updated"
                value={new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}