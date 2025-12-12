import { useState } from 'react';
import { User } from '../App';
import { VideoFeed } from './viewer/VideoFeed';
import { Discover } from './viewer/Discover';
import { ViewerProfile } from './viewer/ViewerProfile';
import { Home, Compass, User as UserIcon } from 'lucide-react';

interface ViewerHomeProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

export function ViewerHome({ user, onUpdateUser }: ViewerHomeProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'discover' | 'profile'>('feed');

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
          {activeTab === 'feed' && <VideoFeed user={user} onUpdateUser={onUpdateUser} />}
          {activeTab === 'discover' && <Discover />}
          {activeTab === 'profile' && <ViewerProfile user={user} onUpdateUser={onUpdateUser} />}
        </div>

        {/* Bottom Navigation */}
        <div className="border-t border-gray-200 px-6 py-3 bg-white">
          <div className="flex justify-around items-center">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex flex-col items-center gap-1 ${
                activeTab === 'feed' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs">Home</span>
            </button>

            <button
              onClick={() => setActiveTab('discover')}
              className={`flex flex-col items-center gap-1 ${
                activeTab === 'discover' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Compass className="w-6 h-6" />
              <span className="text-xs">Discover</span>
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
