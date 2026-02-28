import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudDrizzle, 
  Wind,
  LucideProps
} from 'lucide-react';
import { WeatherData } from '@/lib/weather/types';

interface WeatherIconProps extends LucideProps {
  condition: WeatherData['condition'];
}

export function WeatherIcon({ condition, ...props }: WeatherIconProps) {
  switch (condition) {
    case 'clear':
      return <Sun {...props} className="text-yellow-500" />;
    case 'clouds':
      return <Cloud {...props} className="text-blue-400" />;
    case 'rain':
      return <CloudRain {...props} className="text-blue-600" />;
    case 'snow':
      return <CloudSnow {...props} className="text-indigo-200" />;
    case 'thunderstorm':
      return <CloudLightning {...props} className="text-purple-600" />;
    case 'drizzle':
      return <CloudDrizzle {...props} className="text-blue-300" />;
    case 'atmosphere':
      return <Wind {...props} className="text-gray-400" />;
    default:
      return <Sun {...props} />;
  }
}