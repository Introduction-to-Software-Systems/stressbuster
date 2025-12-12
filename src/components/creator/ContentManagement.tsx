import { useState } from 'react';
import { User } from '../../App';
import {
  Plus,
  Eye,
  Heart,
  MessageCircle,
  MoreVertical,
  Play,
  TrendingUp,
} from 'lucide-react';
import { CommentsView } from './CommentsView';

interface ContentManagementProps {
  user: User;
}

interface VideoContent {
  id: string;
  emoji: string;
  title: string;
  status: 'published' | 'processing' | 'draft';
  views: number;
  likes: number;
  comments: number;
  earnings: number;
  uploadedAt: string;
}

const mockContent: VideoContent[] = [
  {
    id: '1',
    emoji: '🎭',
    title: 'Office Pranks Gone Wrong',
    status: 'published',
    views: 12500,
    likes: 890,
    comments: 156,
    earnings: 45.50,
    uploadedAt: '2 days ago',
  },
  {
    id: '2',
    emoji: '😂',
    title: 'Stand-up Comedy Night',
    status: 'published',
    views: 8900,
    likes: 654,
    comments: 98,
    earnings: 32.20,
    uploadedAt: '5 days ago',
  },
  {
    id: '3',
    emoji: '🎪',
    title: 'Improv Challenge',
    status: 'processing',
    views: 0,
    likes: 0,
    comments: 0,
    earnings: 0,
    uploadedAt: '1 hour ago',
  },
];

export function ContentManagement({ user }: ContentManagementProps) {
  const [showComments, setShowComments] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoContent | null>(null);

  const handleViewComments = (video: VideoContent) => {
    setSelectedVideo(video);
    setShowComments(true);
  };

  if (showComments && selectedVideo) {
    return <CommentsView video={selectedVideo} onBack={() => setShowComments(false)} />;
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h1 className="text-xl">My Content</h1>
          <p className="text-sm text-gray-500">{mockContent.length} videos</p>
        </div>
        <button className="p-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-xl">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Upload Instructions */}
      <div className="mx-4 mt-4 bg-purple-50 border border-purple-200 rounded-2xl p-4">
        <h3 className="text-sm mb-2">📝 Upload Guidelines</h3>
        <ul className="text-xs text-gray-700 space-y-1">
          <li>• Original comedy content only</li>
          <li>• Max duration: 5 minutes</li>
          <li>• Family-friendly content preferred</li>
          <li>• High-quality video (720p or higher)</li>
        </ul>
      </div>

      {/* Content List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {mockContent.map((video) => (
          <div
            key={video.id}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
          >
            <div className="flex items-start gap-3 p-3">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 relative">
                <span className="text-3xl">{video.emoji}</span>
                {video.status === 'processing' && (
                  <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm">{video.title}</h3>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      video.status === 'published'
                        ? 'bg-green-100 text-green-600'
                        : video.status === 'processing'
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                  </span>
                  <span className="text-xs text-gray-500">{video.uploadedAt}</span>
                </div>

                {video.status === 'published' && (
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className="text-center">
                      <p className="text-gray-500">Views</p>
                      <p>{(video.views / 1000).toFixed(1)}K</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500">Likes</p>
                      <p>{video.likes}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500">Comments</p>
                      <p>{video.comments}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500">Earned</p>
                      <p className="text-green-600">${video.earnings}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {video.status === 'published' && (
              <div className="border-t border-gray-100 px-3 py-2 flex gap-2">
                <button
                  onClick={() => handleViewComments(video)}
                  className="flex-1 text-xs text-purple-600 py-2 hover:bg-purple-50 rounded-lg transition-colors"
                >
                  View Comments
                </button>
                <button className="flex-1 text-xs text-gray-600 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                  Analytics
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
