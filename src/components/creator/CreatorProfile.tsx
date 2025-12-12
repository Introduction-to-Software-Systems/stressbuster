import { useState } from 'react';
import { User } from '../../App';
import {
  Settings,
  DollarSign,
  CreditCard,
  Mail,
  Award,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  CheckCircle,
} from 'lucide-react';
import { WithdrawEarnings } from './WithdrawEarnings';

interface CreatorProfileProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

export function CreatorProfile({ user, onUpdateUser }: CreatorProfileProps) {
  const [showWithdraw, setShowWithdraw] = useState(false);

  const handleWithdrawComplete = (amount: number) => {
    setShowWithdraw(false);
    onUpdateUser({ earnings: user.earnings - amount });
  };

  if (showWithdraw) {
    return (
      <WithdrawEarnings
        availableEarnings={user.earnings}
        onComplete={handleWithdrawComplete}
        onClose={() => setShowWithdraw(false)}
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
              <span className="text-3xl">🎬</span>
            </div>
            <div>
              <h2 className="text-xl">{user.phone}</h2>
              <p className="text-purple-200 text-sm">Creator Mode</p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Earnings Display */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-purple-200 text-sm">Total Earnings</p>
              <p className="text-3xl">${user.earnings.toFixed(2)}</p>
            </div>
            <DollarSign className="w-10 h-10 text-yellow-300" />
          </div>
          <button
            onClick={() => setShowWithdraw(true)}
            className="w-full bg-white text-purple-600 py-2 rounded-xl text-sm hover:shadow-lg transition-all"
          >
            Withdraw Earnings
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <StatBox label="Videos" value="12" icon="🎥" />
          <StatBox label="Followers" value="1.5K" icon="👥" />
          <StatBox label="Views" value="45K" icon="👀" />
        </div>

        {/* Performance This Month */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="text-sm">This Month</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Earnings</p>
              <p className="text-lg text-green-600">+$234.50</p>
            </div>
            <div>
              <p className="text-gray-600">New Views</p>
              <p className="text-lg text-green-600">+8.2K</p>
            </div>
          </div>
        </div>

        {/* Profile Settings */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <MenuItem
            icon={<Mail className="w-5 h-5 text-purple-600" />}
            title="Email Verification"
            subtitle="Required for withdrawals"
            badge="Unverified"
          />
          <MenuItem
            icon={<CreditCard className="w-5 h-5 text-purple-600" />}
            title="Payment Methods"
            subtitle="Manage withdrawal options"
          />
          <MenuItem
            icon={<Award className="w-5 h-5 text-purple-600" />}
            title="Creator Badge"
            subtitle="Unlock exclusive features"
            value="Level 2"
          />
        </div>

        {/* Achievements */}
        <div className="bg-purple-50 rounded-2xl p-4">
          <h3 className="text-sm mb-3">Achievements</h3>
          <div className="space-y-2">
            <Achievement
              emoji="🎯"
              title="First Upload"
              description="Upload your first video"
              completed
            />
            <Achievement
              emoji="🔥"
              title="100 Likes"
              description="Get 100 total likes"
              completed
            />
            <Achievement
              emoji="💰"
              title="First Earning"
              description="Earn your first dollar"
              completed
            />
            <Achievement
              emoji="⭐"
              title="1K Subscribers"
              description="Reach 1,000 subscribers"
              completed
            />
            <Achievement
              emoji="👑"
              title="10K Views"
              description="Get 10,000 total views"
              completed={false}
              progress={45}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatBoxProps {
  label: string;
  value: string;
  icon: string;
}

function StatBox({ label, value, icon }: StatBoxProps) {
  return (
    <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-3 text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <p className="text-lg">{value}</p>
      <p className="text-xs text-gray-600">{label}</p>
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

interface AchievementProps {
  emoji: string;
  title: string;
  description: string;
  completed: boolean;
  progress?: number;
}

function Achievement({ emoji, title, description, completed, progress }: AchievementProps) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl ${completed ? 'bg-white' : 'bg-gray-50'}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${completed ? 'bg-gradient-to-br from-purple-400 to-pink-500' : 'bg-gray-300'}`}>
        <span className="text-xl">{emoji}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm">{title}</p>
          {completed && <CheckCircle className="w-4 h-4 text-green-500" />}
        </div>
        <p className="text-xs text-gray-500">{description}</p>
        {!completed && progress !== undefined && (
          <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
            <div
              className="bg-purple-600 h-1 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
}
