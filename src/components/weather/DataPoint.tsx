import { ReactNode } from 'react';

interface DataPointProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  unit?: string;
}

export function DataPoint({ icon, label, value, unit }: DataPointProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-white/20 shadow-sm transition-all hover:bg-white/80">
      <div className="p-2 bg-primary/10 rounded-lg text-primary">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        <span className="text-lg font-bold text-foreground">
          {value}{unit}
        </span>
      </div>
    </div>
  );
}