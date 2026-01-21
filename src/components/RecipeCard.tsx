import { Recipe } from '@/types';
import { Flame, Dumbbell, ChefHat } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface RecipeCardProps {
  recipe: Recipe;
  onEat: (recipe: Recipe) => void;
  onViewDetails?: (recipe: Recipe) => void;
}

const categoryColors = {
  breakfast: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  shake: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  lunch: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  dinner: 'bg-red-500/20 text-red-400 border-red-500/30',
  snack: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const categoryEmojis = {
  breakfast: '🍳',
  shake: '🥤',
  lunch: '🍔',
  dinner: '🍖',
  snack: '🥜',
};

export function RecipeCard({ recipe, onEat, onViewDetails }: RecipeCardProps) {
  const handleEat = () => {
    onEat(recipe);
    toast.success(`Logged: ${recipe.name}`, {
      description: `+${recipe.calories} kcal, +${recipe.protein}g protein`,
      duration: 2000,
    });
  };

  return (
    <div className="gradient-card rounded-xl border border-border overflow-hidden animate-scale-in">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{categoryEmojis[recipe.category]}</span>
            <div>
              <h3 className="font-semibold text-sm leading-tight">{recipe.name}</h3>
              <span className={cn(
                'inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full border',
                categoryColors[recipe.category]
              )}>
                {recipe.category}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{recipe.calories}</span>
            <span className="text-xs text-muted-foreground">kcal</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Dumbbell className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{recipe.protein}g</span>
            <span className="text-xs text-muted-foreground">protein</span>
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs text-muted-foreground line-clamp-2">
            {recipe.ingredients.slice(0, 3).join(', ')}
            {recipe.ingredients.length > 3 && '...'}
          </p>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={handleEat}
            className="flex-1 h-9 text-xs font-semibold"
            variant="default"
          >
            🍽️ Eat This
          </Button>
          {onViewDetails && (
            <Button
              onClick={() => onViewDetails(recipe)}
              variant="secondary"
              className="h-9 px-3"
            >
              <ChefHat className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
