import React, { useState } from 'react';
import { X, Scale } from 'lucide-react';

interface WeightCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (weight: number) => void;
  lastWeight?: number;
}

export const WeightCheckInModal = ({ isOpen, onClose, onSubmit, lastWeight }: WeightCheckInModalProps) => {
  const [weight, setWeight] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight) {
      onSubmit(parseFloat(weight));
      setWeight('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-xl shadow-2xl p-6 animate-in fade-in zoom-in duration-200">
        
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-full">
              <Scale className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Weekly Check-In</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">
              Current Weight (kg)
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.1"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-background border border-input rounded-lg px-4 py-3 text-lg font-semibold focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder={lastWeight ? `Last recorded: ${lastWeight}kg` : '0.0 kg'}
                autoFocus
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                kg
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-lg border border-input font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Skip
            </button>
            <button
              type="submit"
              disabled={!weight}
              className="flex-1 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/25"
            >
              Log Weight
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};