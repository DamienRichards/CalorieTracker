import { Recipe } from '@/types';
import { Button } from '@/components/ui/button';
import { X, Flame, Dumbbell } from 'lucide-react';

interface RecipeDetailModalProps {
  recipe: Recipe;
  onClose: () => void;
  onEat: (recipe: Recipe) => void;
}

export function RecipeDetailModal({ recipe, onClose, onEat }: RecipeDetailModalProps) {
  const handleEat = () => {
    onEat(recipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div 
        className="w-full max-w-lg gradient-card rounded-t-2xl sm:rounded-2xl border border-border overflow-hidden animate-slide-up"
        style={{ maxHeight: '85vh' }}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-bold text-lg">{recipe.name}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 140px)' }}>
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
              <Flame className="w-5 h-5 text-primary" />
              <div>
                <span className="font-bold text-lg">{recipe.calories}</span>
                <span className="text-muted-foreground text-sm ml-1">kcal</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
              <Dumbbell className="w-5 h-5 text-primary" />
              <div>
                <span className="font-bold text-lg">{recipe.protein}g</span>
                <span className="text-muted-foreground text-sm ml-1">protein</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-primary">Ingredients</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {recipe.instructions && (
            <div className="mb-6">
              <h3 className="font-semibold mb-3 text-primary">Instructions</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {recipe.instructions}
              </p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border">
          <Button onClick={handleEat} className="w-full h-12 text-base font-semibold">
            🍽️ Eat This (+{recipe.calories} kcal)
          </Button>
        </div>
      </div>
    </div>
  );
}
