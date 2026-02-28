import { WeatherService, WeatherData, Coordinates } from './types';

export class MockWeatherProvider implements WeatherService {
  async getCurrentWeather(coords: Coordinates): Promise<WeatherData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    return {
      temperature: 24.5,
      feelsLike: 26.2,
      humidity: 62,
      windSpeed: 4.8,
      description: 'Partly Cloudy',
      locationName: `Hyper-Local Area (${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)})`,
      condition: 'clouds',
      timestamp: Date.now(),
    };
  }

  async searchByCity(city: string): Promise<WeatherData> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      temperature: 21.0,
      feelsLike: 20.5,
      humidity: 55,
      windSpeed: 3.2,
      description: 'Clear Sky',
      locationName: city,
      condition: 'clear',
      timestamp: Date.now(),
    };
  }
}