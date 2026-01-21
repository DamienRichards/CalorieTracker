import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dumbbell } from 'lucide-react';

interface OnboardingModalProps {
  onComplete: (data: { weight: number; height: number; age: number; gender: 'male' | 'female' }) => void;
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    if (!w || w < 30 || w > 300) {
      setError('Please enter a valid weight (30-300 kg)');
      return;
    }
    if (!h || h < 100 || h > 250) {
      setError('Please enter a valid height (100-250 cm)');
      return;
    }
    if (!a || a < 13 || a > 100) {
      setError('Please enter a valid age (13-100 years)');
      return;
    }

    onComplete({ weight: w, height: h, age: a, gender });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-sm">
      <div className="w-full max-w-md gradient-card rounded-2xl border border-border p-6 animate-scale-in">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
            <Dumbbell className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-glow">MuscleGain Tracker</h1>
          <p className="text-muted-foreground text-center mt-2">
            Let's set up your bulking profile
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="weight">Current Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              placeholder="e.g., 75"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              placeholder="e.g., 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="e.g., 25"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>
            <RadioGroup
              value={gender}
              onValueChange={(v) => setGender(v as 'male' | 'female')}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2 flex-1">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male" className="cursor-pointer flex-1 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors text-center">
                  👨 Male
                </Label>
              </div>
              <div className="flex items-center space-x-2 flex-1">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female" className="cursor-pointer flex-1 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors text-center">
                  👩 Female
                </Label>
              </div>
            </RadioGroup>
          </div>

          {error && (
            <p className="text-destructive text-sm text-center">{error}</p>
          )}

          <Button type="submit" className="w-full h-12 text-base font-semibold">
            Start Bulking 💪
          </Button>
        </form>
      </div>
    </div>
  );
}
