import { useState } from 'react';
import { Recipe } from '@/types';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeDetailModal } from '@/components/RecipeDetailModal';
import { toast } from 'sonner';

interface KitchenViewProps {
  recipes: Recipe[];
  onLogFood: (name: string, calories: number, protein: number) => void;
}

type FilterCategory = 'all' | 'breakfast' | 'shake' | 'lunch' | 'dinner' | 'snack';

const filterButtons: { id: FilterCategory; label: string; emoji: string }[] = [
  { id: 'all', label: 'All', emoji: '🍽️' },
  { id: 'breakfast', label: 'Breakfast', emoji: '🍳' },
  { id: 'shake', label: 'Shakes', emoji: '🥤' },
  { id: 'lunch', label: 'Lunch', emoji: '🍔' },
  { id: 'dinner', label: 'Dinner', emoji: '🍖' },
  { id: 'snack', label: 'Snacks', emoji: '🥜' },
];

export function KitchenView({ recipes, onLogFood }: KitchenViewProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = filter === 'all' 
    ? recipes 
    : recipes.filter(r => r.category === filter);

  const handleEat = (recipe: Recipe) => {
    onLogFood(recipe.name, recipe.calories, recipe.protein);
  };

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold mb-1">Kitchen</h1>
        <p className="text-sm text-muted-foreground">High-calorie, high-protein recipes for gains</p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-4 px-4 no-scrollbar">
        {filterButtons.map((btn) => (
          <button
            key={btn.id}
            onClick={() => setFilter(btn.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              filter === btn.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            <span>{btn.emoji}</span>
            <span>{btn.label}</span>
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onEat={handleEat}
            onViewDetails={setSelectedRecipe}
          />
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No recipes in this category yet</p>
        </div>
      )}

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onEat={handleEat}
        />
      )}
    </div>
  );
}
