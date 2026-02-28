import { WeatherDashboard } from '@/components/weather/WeatherDashboard';
import { Cloud } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#ECF3F5] via-[#DCEEF2] to-[#E3F2F5] px-4 py-12 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <header className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white/60 rounded-2xl shadow-sm border border-white mb-4">
            <Cloud className="h-10 w-10 text-primary" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-primary">
            LocalCast
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto font-medium">
            Hyper-local environmental intelligence. Get precision data for your exact coordinates, instantly.
          </p>
        </header>

        <WeatherDashboard />

        <footer className="mt-24 text-center text-sm text-muted-foreground/60 font-medium">
          <p>© {new Date().getFullYear()} LocalCast Precision Weather. Data provided by POC Weather Services.</p>
        </footer>
      </div>
    </main>
  );
}