import { useState, useCallback } from 'react';
import { useAppStore } from '@/hooks/useAppStore';
import { OnboardingModal } from '@/components/OnboardingModal';
import { BottomNav } from '@/components/BottomNav';
import { WeightCheckInModal } from '@/components/WeightCheckInModal'; // Updated path to 'ui'
import { DashboardView } from '@/views/DashboardView';
import { KitchenView } from '@/views/KitchenView';
import { FoodsView } from '../views/FoodsView'; // Changed to relative path
import { AddRecipeView } from '@/views/AddRecipeView';
import { ProfileView } from '@/views/ProfileView';
import { Dumbbell } from 'lucide-react';

type NavItem = 'dashboard' | 'kitchen' | 'foods' | 'add' | 'profile';

const Index = () => {
  const [activeView, setActiveView] = useState<NavItem>('dashboard');
  const { 
    profile, 
    dailyLog, 
    recipes, 
    showWeightCheckIn,
    isLoading, 
    saveProfile, 
    logFood, 
    addRecipe,
    resetDailyLog,
    logWeight,
    dismissWeightCheckIn,
    getLastWeight,
    getWeekData,
  } = useAppStore();

  const handleResetProfile = useCallback(() => {
    localStorage.clear();
    window.location.reload();
  }, []);

  // --- THE FIX: Bridge Function ---
  // Unpacks the single object from FoodsView and sends 3 separate arguments to the store
  const handleManualFoodLog = (food: any) => {
    logFood(food.name, food.calories, food.protein);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <Dumbbell className="w-12 h-12 text-primary" />
          <span className="text-muted-foreground">Loading...</span>
        </div>
      </div>
    );
  }

  if (!profile?.onboarded) {
    return <OnboardingModal onComplete={saveProfile} />;
  }

  const weekData = getWeekData();

  return (
    <div className="min-h-screen bg-background">
      {activeView === 'dashboard' && dailyLog && (
        <DashboardView 
          profile={profile} 
          dailyLog={dailyLog}
          weekData={weekData}
          onLogFood={logFood}
          onReset={resetDailyLog}
        />
      )}
      
      {activeView === 'kitchen' && (
        <KitchenView 
          recipes={recipes} 
          onLogFood={logFood}
        />
      )}

      {activeView === 'foods' && (
        // Passing the bridge function here instead of logFood directly
        <FoodsView onLogFood={handleManualFoodLog} />
      )}
      
      {activeView === 'add' && (
        <AddRecipeView onAddRecipe={addRecipe} />
      )}
      
      {activeView === 'profile' && (
        <ProfileView 
          profile={profile}
          onResetProfile={handleResetProfile}
        />
      )}

      <BottomNav active={activeView} onNavigate={setActiveView} />

      <WeightCheckInModal
        isOpen={showWeightCheckIn}
        onClose={dismissWeightCheckIn}
        onSubmit={logWeight}
        lastWeight={getLastWeight()}
      />
    </div>
  );
};

export default Index;