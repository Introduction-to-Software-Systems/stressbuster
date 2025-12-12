import { Sparkles } from 'lucide-react';
import type { Screen } from '../App';

interface SplashScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function SplashScreen({ onNavigate }: SplashScreenProps) {
  return (
    <div className="h-full bg-gradient-to-br from-purple-600 via-purple-500 to-purple-700 flex flex-col items-center justify-between px-8 py-16">
      {/* Logo Section */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mb-6 backdrop-blur-sm">
          <Sparkles className="w-12 h-12 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-white text-4xl tracking-wider mb-3">
          STRESS BUSTER
        </h1>
        <p className="text-white/90 text-lg text-center">
          Escape the Stress. Enter the Fun.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-3">
        <button
          onClick={() => onNavigate('login')}
          className="w-full bg-white text-purple-600 py-4 rounded-xl transition-transform active:scale-95"
        >
          Log In
        </button>
        <button
          onClick={() => onNavigate('feed')}
          className="w-full bg-transparent text-white py-4 rounded-xl border-2 border-white transition-transform active:scale-95"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
