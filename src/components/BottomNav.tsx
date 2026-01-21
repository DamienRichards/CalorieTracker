import { Home, ChefHat, PlusCircle, User, Apple } from 'lucide-react';
import { cn } from '@/lib/utils';

type NavItem = 'dashboard' | 'kitchen' | 'foods' | 'add' | 'profile';

interface BottomNavProps {
  active: NavItem;
  onNavigate: (item: NavItem) => void;
}

const navItems = [
  { id: 'dashboard' as const, label: 'Track', icon: Home },
  { id: 'kitchen' as const, label: 'Recipes', icon: ChefHat },
  { id: 'foods' as const, label: 'Foods', icon: Apple },
  { id: 'add' as const, label: 'Add', icon: PlusCircle },
  { id: 'profile' as const, label: 'Profile', icon: User },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border safe-area-inset-bottom">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 px-2 py-2 rounded-xl transition-all duration-200 min-w-[56px]',
                'hover:bg-muted/50 active:scale-95',
                isActive && 'text-primary'
              )}
            >
              <Icon 
                className={cn(
                  'w-5 h-5 transition-all duration-200',
                  isActive && 'text-primary'
                )} 
              />
              <span className={cn(
                'text-[10px] font-medium transition-all duration-200',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
