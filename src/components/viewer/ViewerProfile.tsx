import { useState } from 'react';
import { User } from '../../App';
import {
  Settings,
  Coins,
  CreditCard,
  Gift,
  Mail,
  ChevronRight,
  Award,
  X,
} from 'lucide-react';
import { SpinWheel } from './SpinWheel';
import { RechargeCredits } from './RechargeCredits';
import { Congratulations } from './Congratulations';

interface ViewerProfileProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

export function ViewerProfile({ user, onUpdateUser }: ViewerProfileProps) {
  const [showSpinWheel, setShowSpinWheel] = useState(false);
  const [showRecharge, setShowRecharge] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const [congratsAmount, setCongratsAmount] = useState(0);

  const handleSpinComplete = (amount: number) => {
    setShowSpinWheel(false);
    setCongratsAmount(amount);
    setShowCongrats(true);
    onUpdateUser({ credits: user.credits + amount });
  };

  const handleRechargeComplete = (amount: number) => {
    setShowRecharge(false);
    setCongratsAmount(amount);
    setShowCongrats(true);
    onUpdateUser({ credits: user.credits + amount });
  };

  if (showSpinWheel) {
    return <SpinWheel onComplete={handleSpinComplete} onClose={() => setShowSpinWheel(false)} />;
  }

  if (showRecharge) {
    return (
      <RechargeCredits
        onComplete={handleRechargeComplete}
        onClose={() => setShowRecharge(false)}
      />
    );
  }

  if (showCongrats) {
    return (
      <Congratulations
        amount={congratsAmount}
        onClose={() => setShowCongrats(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-700 px-6 py-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
              <span className="text-3xl">👤</span>
            </div>
            <div>
              <h2 className="text-xl">{user.phone}</h2>
              <p className="text-purple-200 text-sm">Viewer Mode</p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Credits Display */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm">Available Credits</p>
              <p className="text-3xl">{user.credits}</p>
            </div>
            <Coins className="w-10 h-10 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setShowRecharge(true)}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-4 text-center hover:shadow-lg transition-shadow"
          >
            <CreditCard className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm">Recharge</div>
          </button>

          <button
            onClick={() => setShowSpinWheel(true)}
            className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-4 text-center hover:shadow-lg transition-shadow"
          >
            <Gift className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm">Spin & Win</div>
          </button>
        </div>

        {/* Menu Items */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <MenuItem
            icon={<Mail className="w-5 h-5 text-purple-600" />}
            title="Email Verification"
            subtitle="Verify to unlock rewards"
            badge="Unverified"
          />
          <MenuItem
            icon={<Award className="w-5 h-5 text-purple-600" />}
            title="Referral Code"
            subtitle="Invite friends & earn"
            value={user.referralCode || 'N/A'}
          />
          <MenuItem
            icon={<Coins className="w-5 h-5 text-purple-600" />}
            title="Transaction History"
            subtitle="View all credits activity"
          />
        </div>

        {/* Stats */}
        <div className="bg-purple-50 rounded-2xl p-4">
          <h3 className="text-sm text-gray-700 mb-3">Watch Stats</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl text-purple-600">24</p>
              <p className="text-xs text-gray-600">Videos Watched</p>
            </div>
            <div>
              <p className="text-2xl text-purple-600">3.5h</p>
              <p className="text-xs text-gray-600">Total Time</p>
            </div>
            <div>
              <p className="text-2xl text-purple-600">12</p>
              <p className="text-xs text-gray-600">Liked</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  value?: string;
  badge?: string;
}

function MenuItem({ icon, title, subtitle, value, badge }: MenuItemProps) {
  return (
    <button className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1 text-left">
        <div className="flex items-center gap-2">
          <p className="text-sm">{title}</p>
          {badge && (
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
      {value ? (
        <p className="text-sm text-gray-600">{value}</p>
      ) : (
        <ChevronRight className="w-5 h-5 text-gray-400" />
      )}
    </button>
  );
}
