import { cn } from '@/lib/utils';

interface CircularProgressProps {
  value: number;
  max: number;
  label: string;
  unit: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CircularProgress({ 
  value, 
  max, 
  label, 
  unit, 
  size = 'lg',
  className 
}: CircularProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const isOver = value > max;
  
  const sizeConfig = {
    sm: { diameter: 100, stroke: 8 },
    md: { diameter: 140, stroke: 10 },
    lg: { diameter: 180, stroke: 12 },
  };
  
  const { diameter, stroke } = sizeConfig[size];
  const radius = (diameter - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn('relative flex flex-col items-center', className)}>
      <svg width={diameter} height={diameter} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={stroke}
        />
        {/* Progress circle */}
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          fill="none"
          stroke={isOver ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
          style={{
            filter: isOver 
              ? 'drop-shadow(0 0 8px hsl(0 84% 60% / 0.4))' 
              : 'drop-shadow(0 0 8px hsl(142 70% 45% / 0.3))'
          }}
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn(
          'font-bold',
          size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-xl',
          isOver ? 'text-destructive' : 'text-foreground'
        )}>
          {Math.round(value)}
        </span>
        <span className="text-muted-foreground text-sm">/ {max} {unit}</span>
      </div>
      
      <span className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}
