import { BookOpen, TrendingUp, Calendar, Award, Clock, Bell, Users, BarChart3, Video } from 'lucide-react';

interface DashboardProps {
  onNavigate?: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Current GPA', value: '3.75', icon: TrendingUp, color: 'bg-blue-100 text-blue-600' },
    { label: 'Credits Enrolled', value: '17', icon: BookOpen, color: 'bg-green-100 text-green-600' },
    { label: 'This Week', value: '8 Classes', icon: Calendar, color: 'bg-purple-100 text-purple-600' },
    { label: 'Achievements', value: '12', icon: Award, color: 'bg-yellow-100 text-yellow-600' },
  ];

  const upcomingClasses = [
    { name: 'Data Structures', time: '10:00 AM', room: 'Building A, Room 201', color: 'bg-blue-500' },
    { name: 'Database Systems', time: '2:00 PM', room: 'Building B, Room 105', color: 'bg-green-500' },
  ];

  const recentActivity = [
    { text: 'Assignment 3 submitted for CS 301', time: '2 hours ago', icon: BookOpen },
    { text: 'New message from Dr. Anderson', time: '5 hours ago', icon: Bell },
    { text: 'Grade posted for Web Development Project', time: '1 day ago', icon: TrendingUp },
  ];

  const quickAccessCards = [
    { title: 'Study Groups', description: 'Join or create study sessions', icon: Users, action: 'study-groups', color: 'bg-purple-50 border-purple-200 hover:bg-purple-100' },
    { title: 'Tutoring', description: 'Find a tutor or become one', icon: Video, action: 'tutoring', color: 'bg-green-50 border-green-200 hover:bg-green-100' },
    { title: 'Analytics', description: 'View your performance metrics', icon: BarChart3, action: 'analytics', color: 'bg-blue-50 border-blue-200 hover:bg-blue-100' },
    { title: 'Appointments', description: 'Manage your meetings', icon: Calendar, action: 'appointments', color: 'bg-orange-50 border-orange-200 hover:bg-orange-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="size-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Access Cards */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-4">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickAccessCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <button
                key={index}
                onClick={() => onNavigate?.(card.action)}
                className={`${card.color} border rounded-lg p-4 text-left transition-all hover:shadow-md`}
              >
                <Icon className="size-8 mb-3 text-gray-700" />
                <h3 className="font-medium text-gray-900 mb-1">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}