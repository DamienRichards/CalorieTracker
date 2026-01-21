import { useState } from 'react';
import { Recipe } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';

interface AddRecipeViewProps {
  onAddRecipe: (recipe: Omit<Recipe, 'id'>) => void;
}

export function AddRecipeView({ onAddRecipe }: AddRecipeViewProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Recipe['category']>('lunch');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [ingredients, setIngredients] = useState<string[]>(['']);
  const [instructions, setInstructions] = useState('');

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const updateIngredient = (index: number, value: string) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const removeIngredient = (index: number) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const cal = parseInt(calories);
    const prot = parseInt(protein);
    const validIngredients = ingredients.filter(i => i.trim() !== '');

    if (!trimmedName) {
      toast.error('Please enter a recipe name');
      return;
    }
    if (!cal || cal <= 0) {
      toast.error('Please enter valid calories');
      return;
    }
    if (!prot || prot < 0) {
      toast.error('Please enter valid protein');
      return;
    }
    if (validIngredients.length === 0) {
      toast.error('Please add at least one ingredient');
      return;
    }

    onAddRecipe({
      name: trimmedName,
      category,
      calories: cal,
      protein: prot,
      ingredients: validIngredients,
      instructions: instructions.trim() || undefined,
    });

    // Reset form
    setName('');
    setCalories('');
    setProtein('');
    setIngredients(['']);
    setInstructions('');
    
    toast.success('Recipe added!', {
      description: `${trimmedName} is now in your Kitchen`,
    });
  };

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold mb-1">Add Recipe</h1>
        <p className="text-sm text-muted-foreground">Create your own high-calorie meals</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name">Recipe Name</Label>
          <Input
            id="name"
            placeholder="e.g., Monster Mass Shake"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12"
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={category} onValueChange={(v) => setCategory(v as Recipe['category'])}>
            <SelectTrigger className="h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="breakfast">🍳 Breakfast</SelectItem>
              <SelectItem value="shake">🥤 Shake</SelectItem>
              <SelectItem value="lunch">🍔 Lunch</SelectItem>
              <SelectItem value="dinner">🍖 Dinner</SelectItem>
              <SelectItem value="snack">🥜 Snack</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="calories">Calories (kcal)</Label>
            <Input
              id="calories"
              type="number"
              placeholder="e.g., 500"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="protein">Protein (g)</Label>
            <Input
              id="protein"
              type="number"
              placeholder="e.g., 35"
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
              className="h-12"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Ingredients</Label>
          <div className="space-y-2">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder={`Ingredient ${index + 1}`}
                  value={ingredient}
                  onChange={(e) => updateIngredient(index, e.target.value)}
                  className="h-10"
                  maxLength={100}
                />
                {ingredients.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeIngredient(index)}
                    className="shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addIngredient}
            className="mt-2"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Ingredient
          </Button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="instructions">Instructions (optional)</Label>
          <Textarea
            id="instructions"
            placeholder="How to prepare this recipe..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={4}
            maxLength={1000}
          />
        </div>

        <Button type="submit" className="w-full h-12 text-base font-semibold">
          Save Recipe 📖
        </Button>
      </form>
    </div>
  );
}
