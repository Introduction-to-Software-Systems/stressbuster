import { User } from '../../App';
import {
  TrendingUp,
  Eye,
  Heart,
  DollarSign,
  Video,
  Users,
  Clock,
  ArrowUp,
} from 'lucide-react';

interface DashboardHomeProps {
  user: User;
}

export function DashboardHome({ user }: DashboardHomeProps) {
  const stats = {
    totalEarnings: user.earnings,
    thisMonth: 234.50,
    totalViews: 45678,
    totalLikes: 3421,
    totalVideos: 12,
    subscribers: 1534,
    avgWatchTime: '2:34',
    completionRate: 78,
  };

  const recentVideos = [
    { id: '1', title: 'Office Pranks Gone Wrong', views: 12500, earnings: 45.50, trend: 12 },
    { id: '2', title: 'Stand-up Comedy Night', views: 8900, earnings: 32.20, trend: -5 },
    { id: '3', title: 'Improv Challenge', views: 6700, earnings: 24.80, trend: 8 },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-700 px-6 py-6 text-white">
        <h1 className="text-xl mb-1">Creator Dashboard</h1>
        <p className="text-purple-200 text-sm">Track your performance</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Earnings Card */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-green-100 text-sm">Total Earnings</p>
              <p className="text-3xl">${stats.totalEarnings.toFixed(2)}</p>
            </div>
            <DollarSign className="w-12 h-12 text-green-200" />
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ArrowUp className="w-4 h-4" />
            <span>+${stats.thisMonth.toFixed(2)} this month</span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<Eye className="w-5 h-5 text-blue-600" />}
            label="Total Views"
            value={stats.totalViews.toLocaleString()}
            bgColor="bg-blue-50"
          />
          <StatCard
            icon={<Heart className="w-5 h-5 text-pink-600" />}
            label="Total Likes"
            value={stats.totalLikes.toLocaleString()}
            bgColor="bg-pink-50"
          />
          <StatCard
            icon={<Video className="w-5 h-5 text-purple-600" />}
            label="Videos"
            value={stats.totalVideos.toString()}
            bgColor="bg-purple-50"
          />
          <StatCard
            icon={<Users className="w-5 h-5 text-orange-600" />}
            label="Subscribers"
            value={stats.subscribers.toLocaleString()}
            bgColor="bg-orange-50"
          />
        </div>

        {/* Performance */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4">
          <h3 className="text-sm mb-3">Performance</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Avg. Watch Time</span>
                <span>{stats.avgWatchTime}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Completion Rate</span>
                <span>{stats.completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${stats.completionRate}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Videos */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4">
          <h3 className="text-sm mb-3">Recent Videos</h3>
          <div className="space-y-3">
            {recentVideos.map((video) => (
              <div key={video.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🎬</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm truncate mb-1">{video.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      {video.earnings.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${video.trend > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {video.trend > 0 ? '+' : ''}{video.trend}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  bgColor: string;
}

function StatCard({ icon, label, value, bgColor }: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-gray-600">{label}</span>
      </div>
      <p className="text-xl">{value}</p>
    </div>
  );
}
