import { TrendingUp, Flame, Sparkles, Search } from 'lucide-react';

interface TrendingVideo {
  id: string;
  emoji: string;
  title: string;
  creator: string;
  views: string;
  trend: 'up' | 'hot' | 'new';
}

const trendingVideos: TrendingVideo[] = [
  { id: '1', emoji: '🎭', title: 'Best Comedy Moments 2024', creator: 'ComedyKing', views: '50K', trend: 'hot' },
  { id: '2', emoji: '😂', title: 'Epic Fail Compilation', creator: 'LaughFactory', views: '35K', trend: 'up' },
  { id: '3', emoji: '🤣', title: 'Stand-up Highlights', creator: 'FunnyBones', views: '28K', trend: 'new' },
  { id: '4', emoji: '😆', title: 'Pranks & Reactions', creator: 'JokeMaster', views: '42K', trend: 'hot' },
  { id: '5', emoji: '🎪', title: 'Improv Comedy Show', creator: 'ComedyKing', views: '31K', trend: 'up' },
  { id: '6', emoji: '🎬', title: 'Behind the Scenes', creator: 'LaughFactory', views: '19K', trend: 'new' },
];

const categories = [
  { id: '1', name: 'Stand-up', emoji: '🎤', count: 245 },
  { id: '2', name: 'Pranks', emoji: '😈', count: 189 },
  { id: '3', name: 'Skits', emoji: '🎭', count: 312 },
  { id: '4', name: 'Improv', emoji: '🎪', count: 156 },
  { id: '5', name: 'Reactions', emoji: '😮', count: 203 },
  { id: '6', name: 'Fails', emoji: '🤦', count: 278 },
];

export function Discover() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h1 className="text-xl mb-4">Discover</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search videos..."
            className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Categories */}
        <div className="px-6 py-4">
          <h2 className="mb-3">Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-4 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{category.emoji}</div>
                <div className="text-sm">{category.name}</div>
                <div className="text-xs text-gray-500">{category.count}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div className="px-6 py-4 border-t border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h2>Trending Now</h2>
          </div>
          <div className="space-y-3">
            {trendingVideos.map((video, index) => (
              <div
                key={video.id}
                className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="text-sm text-gray-400 w-6">{index + 1}</div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">{video.emoji}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm truncate">{video.title}</h3>
                  <p className="text-xs text-gray-500">
                    {video.creator} • {video.views} views
                  </p>
                </div>
                <div>
                  {video.trend === 'hot' && <Flame className="w-5 h-5 text-orange-500" />}
                  {video.trend === 'up' && <TrendingUp className="w-5 h-5 text-green-500" />}
                  {video.trend === 'new' && <Sparkles className="w-5 h-5 text-purple-500" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
