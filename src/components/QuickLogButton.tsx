import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface QuickLogButtonProps {
  label: string;
  sublabel?: string;
  emoji: string;
  calories: number;
  protein: number;
  onClick: () => void;
  variant?: 'default' | 'accent';
  className?: string;
}

export function QuickLogButton({
  label,
  sublabel,
  emoji,
  calories,
  protein,
  onClick,
  variant = 'default',
  className,
}: QuickLogButtonProps) {
  const handleClick = () => {
    onClick();
    toast.success(`+${calories} kcal, +${protein}g protein`, {
      description: label,
      duration: 2000,
    });
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200',
        'active:scale-95 hover:scale-105',
        variant === 'default' 
          ? 'bg-secondary hover:bg-secondary/80 border border-border' 
          : 'bg-primary/10 hover:bg-primary/20 border border-primary/30',
        className
      )}
    >
      <span className="text-2xl mb-1">{emoji}</span>
      <span className={cn(
        'text-xs font-medium text-center whitespace-pre-line leading-tight',
        variant === 'accent' && 'text-primary'
      )}>
        {label}
      </span>
      {sublabel && (
        <span className="text-[10px] text-muted-foreground mt-0.5">
          {sublabel}
        </span>
      )}
      <div className="flex gap-2 mt-1 text-[10px] text-muted-foreground">
        <span>{calories} kcal</span>
        <span>{protein}g</span>
      </div>
    </button>
  );
}
