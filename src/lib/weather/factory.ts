import { WeatherService } from './types';
import { MockWeatherProvider } from './mock-provider';

export function createWeatherService(): WeatherService {
  // In a real app, check for process.env.OPENWEATHER_API_KEY and return OpenWeatherProvider
  return new MockWeatherProvider();
}