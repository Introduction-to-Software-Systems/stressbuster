import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { PhoneLogin } from './components/PhoneLogin';
import { OTPVerification } from './components/OTPVerification';
import { ReferralCode } from './components/ReferralCode';
import { ViewerOnboarding } from './components/ViewerOnboarding';
import { CreatorOnboarding } from './components/CreatorOnboarding';
import { ViewerHome } from './components/ViewerHome';
import { CreatorDashboard } from './components/CreatorDashboard';

export type UserRole = 'viewer' | 'creator' | null;

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  credits: number;
  earnings: number;
  hasCompletedOnboarding: boolean;
  referralCode?: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('splash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [user, setUser] = useState<User | null>(null);

  const handleSplashComplete = () => {
    setCurrentScreen('phone-login');
  };

  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    setCurrentScreen('otp-verification');
  };

  const handleOTPVerify = () => {
    setCurrentScreen('referral-code');
  };

  const handleReferralSubmit = (referralCode: string) => {
    // Create new user with bonus credits if referral code used
    const bonusCredits = referralCode ? 50 : 0;
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      phone: phoneNumber,
      role: null,
      credits: 100 + bonusCredits,
      earnings: 0,
      hasCompletedOnboarding: false,
      referralCode: referralCode || undefined,
    };
    setUser(newUser);
    setCurrentScreen('role-selection');
  };

  const handleRoleSelect = (role: UserRole) => {
    if (user) {
      setUser({ ...user, role });
      if (role === 'viewer') {
        setCurrentScreen('viewer-onboarding');
      } else {
        setCurrentScreen('creator-onboarding');
      }
    }
  };

  const handleViewerOnboardingComplete = () => {
    if (user) {
      setUser({ ...user, hasCompletedOnboarding: true });
      setCurrentScreen('viewer-home');
    }
  };

  const handleCreatorOnboardingComplete = () => {
    if (user) {
      setUser({ ...user, hasCompletedOnboarding: true });
      setCurrentScreen('creator-dashboard');
    }
  };

  const handleUpdateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700">
      {currentScreen === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}
      {currentScreen === 'phone-login' && <PhoneLogin onSubmit={handlePhoneSubmit} />}
      {currentScreen === 'otp-verification' && (
        <OTPVerification phone={phoneNumber} onVerify={handleOTPVerify} />
      )}
      {currentScreen === 'referral-code' && <ReferralCode onSubmit={handleReferralSubmit} />}
      {currentScreen === 'role-selection' && (
        <RoleSelection credits={user?.credits || 0} onSelect={handleRoleSelect} />
      )}
      {currentScreen === 'viewer-onboarding' && (
        <ViewerOnboarding onComplete={handleViewerOnboardingComplete} />
      )}
      {currentScreen === 'creator-onboarding' && (
        <CreatorOnboarding onComplete={handleCreatorOnboardingComplete} />
      )}
      {currentScreen === 'viewer-home' && user && (
        <ViewerHome user={user} onUpdateUser={handleUpdateUser} />
      )}
      {currentScreen === 'creator-dashboard' && user && (
        <CreatorDashboard user={user} onUpdateUser={handleUpdateUser} />
      )}
    </div>
  );
}

function RoleSelection({ credits, onSelect }: { credits: number; onSelect: (role: UserRole) => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Status Bar */}
        <div className="bg-purple-600 text-white px-6 py-3 flex justify-between items-center">
          <span>9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-4 h-4">📶</div>
            <div className="w-4 h-4">📡</div>
            <div className="w-6 h-3 border border-white rounded-sm relative">
              <div className="absolute right-0 top-0 bottom-0 left-1/4 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>

        <div className="p-8 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">🎬</span>
            </div>
            <h1 className="text-2xl mb-2">Choose Your Mode</h1>
            <p className="text-gray-600">
              You have <span className="text-purple-600">{credits} credits</span>
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => onSelect('viewer')}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 px-6 rounded-2xl hover:shadow-lg transition-all"
            >
              <div className="text-2xl mb-2">👁️</div>
              <div>Watch & Enjoy</div>
              <div className="text-sm opacity-90">Discover amazing content</div>
            </button>

            <button
              onClick={() => onSelect('creator')}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 px-6 rounded-2xl hover:shadow-lg transition-all"
            >
              <div className="text-2xl mb-2">🎬</div>
              <div>Create & Earn</div>
              <div className="text-sm opacity-90">Share your comedy content</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
