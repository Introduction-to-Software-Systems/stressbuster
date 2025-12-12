import { useState } from 'react';
import { User } from '../App';
import { DashboardHome } from './creator/DashboardHome';
import { ContentManagement } from './creator/ContentManagement';
import { CreatorProfile } from './creator/CreatorProfile';
import { Home, Video, User as UserIcon } from 'lucide-react';

interface CreatorDashboardProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

export function CreatorDashboard({ user, onUpdateUser }: CreatorDashboardProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'profile'>('dashboard');

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden h-[700px] flex flex-col">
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && <DashboardHome user={user} />}
          {activeTab === 'content' && <ContentManagement user={user} />}
          {activeTab === 'profile' && <CreatorProfile user={user} onUpdateUser={onUpdateUser} />}
        </div>

        {/* Bottom Navigation */}
        <div className="border-t border-gray-200 px-6 py-3 bg-white">
          <div className="flex justify-around items-center">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-1 ${
                activeTab === 'dashboard' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs">Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`flex flex-col items-center gap-1 ${
                activeTab === 'content' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Video className="w-6 h-6" />
              <span className="text-xs">Content</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 ${
                activeTab === 'profile' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <UserIcon className="w-6 h-6" />
              <span className="text-xs">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
