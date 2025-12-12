import { ArrowLeft, Heart, Flag } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  timeAgo: string;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: 'JohnDoe',
    avatar: '😄',
    text: 'This is hilarious! Best comedy video I\'ve seen today 😂',
    likes: 24,
    timeAgo: '2 hours ago',
  },
  {
    id: '2',
    author: 'ComedyFan',
    avatar: '🎭',
    text: 'Love your content! Keep it coming!',
    likes: 15,
    timeAgo: '5 hours ago',
  },
  {
    id: '3',
    author: 'LaughQueen',
    avatar: '👑',
    text: 'The timing on that joke was perfect! 👏',
    likes: 32,
    timeAgo: '1 day ago',
  },
  {
    id: '4',
    author: 'FunnyGuy',
    avatar: '😎',
    text: 'Can\'t stop watching this! Shared with all my friends',
    likes: 18,
    timeAgo: '1 day ago',
  },
  {
    id: '5',
    author: 'VideoLover',
    avatar: '💖',
    text: 'You deserve more subscribers! This is gold',
    likes: 41,
    timeAgo: '2 days ago',
  },
];

interface CommentsViewProps {
  video: { title: string; comments: number };
  onBack: () => void;
}

export function CommentsView({ video, onBack }: CommentsViewProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg">Comments</h1>
            <p className="text-sm text-gray-500">{video.comments} comments</p>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mockComments.map((comment) => (
          <div key={comment.id} className="bg-white border border-gray-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">{comment.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{comment.author}</span>
                  <span className="text-xs text-gray-500">{comment.timeAgo}</span>
                </div>
                <p className="text-sm text-gray-700 mb-3">{comment.text}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <button className="flex items-center gap-1 hover:text-pink-600 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span>{comment.likes}</span>
                  </button>
                  <button className="hover:text-gray-700 transition-colors">Reply</button>
                  <button className="hover:text-red-600 transition-colors ml-auto">
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reply Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Reply to comment..."
            className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-3 rounded-xl">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
