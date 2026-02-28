export interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  locationName: string;
  condition: 'clear' | 'clouds' | 'rain' | 'snow' | 'thunderstorm' | 'drizzle' | 'atmosphere';
  timestamp: number;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface WeatherService {
  getCurrentWeather(coords: Coordinates): Promise<WeatherData>;
  searchByCity(city: string): Promise<WeatherData>;
}