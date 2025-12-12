import { useState } from 'react';
import { User } from '../../App';
import { Play, Heart, MessageCircle, Share2, Grid, AlertCircle } from 'lucide-react';

interface VideoFeedProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
}

interface Video {
  id: string;
  thumbnail: string;
  title: string;
  creator: string;
  views: number;
  likes: number;
  duration: string;
  creditCost: number;
}

const mockVideos: Video[] = [
  {
    id: '1',
    thumbnail: '🎭',
    title: 'Office Pranks Gone Wrong',
    creator: 'ComedyKing',
    views: 12500,
    likes: 890,
    duration: '2:45',
    creditCost: 5,
  },
  {
    id: '2',
    thumbnail: '😂',
    title: 'When You Forget Your Lines',
    creator: 'LaughFactory',
    views: 8900,
    likes: 654,
    duration: '1:30',
    creditCost: 5,
  },
  {
    id: '3',
    thumbnail: '🤣',
    title: 'Stand-up Comedy Night',
    creator: 'FunnyBones',
    views: 15600,
    likes: 1200,
    duration: '3:15',
    creditCost: 5,
  },
  {
    id: '4',
    thumbnail: '😆',
    title: 'Improv Challenge',
    creator: 'ComedyKing',
    views: 9800,
    likes: 745,
    duration: '2:00',
    creditCost: 5,
  },
];

export function VideoFeed({ user, onUpdateUser }: VideoFeedProps) {
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed');
  const [showWarning, setShowWarning] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleVideoClick = (video: Video) => {
    if (user.credits < video.creditCost) {
      setShowWarning(true);
      return;
    }
    setSelectedVideo(video);
    // Deduct credits
    onUpdateUser({ credits: user.credits - video.creditCost });
  };

  if (showWarning) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-full">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl mb-2">Out of Credits!</h3>
          <p className="text-gray-600 mb-6">
            You need more credits to watch videos. Earn credits by watching ads or recharge now!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setShowWarning(false)}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-3 rounded-xl"
            >
              Earn Credits
            </button>
            <button
              onClick={() => setShowWarning(false)}
              className="w-full border-2 border-purple-300 text-purple-600 py-3 rounded-xl"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h1 className="text-xl">For You</h1>
          <p className="text-sm text-gray-500">Credits: {user.credits}</p>
        </div>
        <button
          onClick={() => setViewMode(viewMode === 'feed' ? 'grid' : 'feed')}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Grid className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Videos */}
      <div className="flex-1 overflow-y-auto p-4">
        {viewMode === 'feed' ? (
          <div className="space-y-4">
            {mockVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center relative">
                  <span className="text-6xl">{video.thumbnail}</span>
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                      <Play className="w-6 h-6 text-purple-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-purple-600 text-white text-xs px-2 py-1 rounded">
                    {video.creditCost} credits
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="mb-1">{video.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{video.creator}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Play className="w-4 h-4" />
                      {video.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {video.likes.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {mockVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center relative">
                  <span className="text-4xl">{video.thumbnail}</span>
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                    {video.duration}
                  </div>
                </div>
                <p className="text-sm mt-2 truncate">{video.title}</p>
                <p className="text-xs text-gray-500">{video.views.toLocaleString()} views</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
