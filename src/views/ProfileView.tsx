import { UserProfile } from '@/types';
import { Button } from '@/components/ui/button';
import { Dumbbell, Flame, Target, User, Scale, Ruler, Calendar } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile;
  onResetProfile: () => void;
}

export function ProfileView({ profile, onResetProfile }: ProfileViewProps) {
  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="mb-8">
        <h1 className="text-xl font-bold mb-1">Profile</h1>
        <p className="text-sm text-muted-foreground">Your bulking stats & targets</p>
      </div>

      {/* Profile Card */}
      <div className="gradient-card rounded-xl border border-border p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Bulking Mode</h2>
            <p className="text-sm text-muted-foreground">+500 calorie surplus</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <Scale className="w-5 h-5 text-primary" />
            <div>
              <span className="text-xs text-muted-foreground block">Weight</span>
              <span className="font-semibold">{profile.weight} kg</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <Ruler className="w-5 h-5 text-primary" />
            <div>
              <span className="text-xs text-muted-foreground block">Height</span>
              <span className="font-semibold">{profile.height} cm</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <Calendar className="w-5 h-5 text-primary" />
            <div>
              <span className="text-xs text-muted-foreground block">Age</span>
              <span className="font-semibold">{profile.age} years</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <User className="w-5 h-5 text-primary" />
            <div>
              <span className="text-xs text-muted-foreground block">Gender</span>
              <span className="font-semibold capitalize">{profile.gender}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Targets Card */}
      <div className="gradient-card rounded-xl border border-border p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Daily Targets
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10 border border-primary/30">
            <div className="flex items-center gap-3">
              <Flame className="w-6 h-6 text-primary" />
              <span className="font-medium">Calories</span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary text-glow">{profile.targetCalories}</span>
              <span className="text-muted-foreground ml-1">kcal</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10 border border-primary/30">
            <div className="flex items-center gap-3">
              <Dumbbell className="w-6 h-6 text-primary" />
              <span className="font-medium">Protein</span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary text-glow">{profile.targetProtein}</span>
              <span className="text-muted-foreground ml-1">g</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mt-4">
          Based on your TDEE of {profile.tdee} kcal + 500 surplus
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button 
          variant="destructive" 
          className="w-full"
          onClick={onResetProfile}
        >
          Reset Profile
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          This will clear all your data and show the setup screen
        </p>
      </div>
    </div>
  );
}
