import { CircularProgress } from '@/components/CircularProgress';
import { QuickLogButton } from '@/components/QuickLogButton';
import { WeeklyChart } from '@/components/WeeklyChart';
import { UserProfile, DailyLog, DayLog } from '@/types';
import { shakeOptions, biltongSnack } from '@/data/recipes';
import { RotateCcw, TrendingUp, Flame, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardViewProps {
  profile: UserProfile;
  dailyLog: DailyLog;
  weekData: DayLog[];
  onLogFood: (name: string, calories: number, protein: number) => void;
  onReset: () => void;
}

export function DashboardView({ profile, dailyLog, weekData, onLogFood, onReset }: DashboardViewProps) {
  const remainingCalories = profile.targetCalories - dailyLog.calories;
  const remainingProtein = profile.targetProtein - dailyLog.protein;

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Today's Gains</h1>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onReset}
          className="text-muted-foreground hover:text-destructive"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      {/* Progress Circles */}
      <div className="flex justify-center gap-8 mb-6">
        <CircularProgress
          value={dailyLog.calories}
          max={profile.targetCalories}
          label="Calories"
          unit="kcal"
          size="lg"
        />
        <CircularProgress
          value={dailyLog.protein}
          max={profile.targetProtein}
          label="Protein"
          unit="g"
          size="lg"
        />
      </div>

      {/* Remaining Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="gradient-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Calories Left</span>
          </div>
          <span className={`text-xl font-bold ${remainingCalories <= 0 ? 'text-primary' : 'text-foreground'}`}>
            {remainingCalories > 0 ? remainingCalories : 'Goal hit! 🎉'}
          </span>
        </div>
        <div className="gradient-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Dumbbell className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Protein Left</span>
          </div>
          <span className={`text-xl font-bold ${remainingProtein <= 0 ? 'text-primary' : 'text-foreground'}`}>
            {remainingProtein > 0 ? `${remainingProtein}g` : 'Goal hit! 💪'}
          </span>
        </div>
      </div>

      {/* Quick Log Section */}
      <div className="mb-5">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Quick Log: Shakes
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {shakeOptions.map((shake) => (
            <QuickLogButton
              key={shake.id}
              label={shake.shortName}
              emoji={shake.icon}
              calories={shake.calories}
              protein={shake.protein}
              onClick={() => onLogFood(shake.name, shake.calories, shake.protein)}
            />
          ))}
        </div>
      </div>

      {/* Snack Button */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Quick Snack
        </h2>
        <QuickLogButton
          label="Biltong (50g)"
          sublabel="High protein beef jerky"
          emoji="🥩"
          calories={biltongSnack.calories}
          protein={biltongSnack.protein}
          variant="accent"
          onClick={() => onLogFood(biltongSnack.name, biltongSnack.calories, biltongSnack.protein)}
          className="w-full"
        />
      </div>

      {/* Weekly Charts */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          This Week
        </h2>
        <div className="space-y-3">
          <WeeklyChart
            data={weekData}
            dataKey="calories"
            target={profile.targetCalories}
            color="hsl(142, 70%, 45%)"
            label="Daily Calories"
          />
          <WeeklyChart
            data={weekData}
            dataKey="protein"
            target={profile.targetProtein}
            color="hsl(200, 80%, 50%)"
            label="Daily Protein (g)"
          />
        </div>
      </div>

      {/* Today's Log */}
      {dailyLog.entries.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Today's Entries
          </h2>
          <div className="space-y-2">
            {dailyLog.entries.slice().reverse().map((entry) => (
              <div 
                key={entry.id} 
                className="flex items-center justify-between p-3 rounded-lg bg-card border border-border shadow-card"
              >
                <div>
                  <span className="text-sm font-medium">{entry.name}</span>
                  <span className="text-xs text-muted-foreground block">
                    {new Date(entry.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-primary">{entry.calories} kcal</span>
                  <span className="text-xs text-muted-foreground block">{entry.protein}g protein</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
