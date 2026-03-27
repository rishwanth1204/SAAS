import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Courses } from './components/Courses';
import { Advisor } from './components/Advisor';
import { Appointments } from './components/Appointments';
import { Progress } from './components/Progress';
import { Calendar } from './components/Calendar';
import { Resources } from './components/Resources';
import { Analytics } from './components/Analytics';
import { Tutoring } from './components/Tutoring';
import { Scholarships } from './components/Scholarships';
import { StudyGroups } from './components/StudyGroups';
import { Career } from './components/Career';
import { Registration } from './components/Registration';
import { Achievements } from './components/Achievements';
import { Transcript } from './components/Transcript';
import { Notifications } from './components/Notifications';
import { Profile } from './components/Profile';
import { AIAssistant } from './components/AIAssistant';
import { Gamification } from './components/Gamification';
import { SocialFeed } from './components/SocialFeed';
import { WellnessTracker } from './components/WellnessTracker';
import { LayoutDashboard, BookOpen, Calendar as CalendarIcon, TrendingUp, Library, BarChart3, Users, Award, Briefcase, ClipboardList, Trophy, FileText, Bell, Sparkles, Gamepad2, Share2, Heart, User, ChevronDown, LogOut, Settings } from 'lucide-react';

// ── NEW: backend connection imports (does not change any UI) ──
import { AuthProvider, useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/LoginPage';

type Tab = 'dashboard' | 'courses' | 'advisor' | 'appointments' | 'progress' | 'calendar' | 'resources' | 'analytics' | 'tutoring' | 'scholarships' | 'study-groups' | 'career' | 'registration' | 'achievements' | 'transcript' | 'notifications' | 'profile' | 'ai-assistant' | 'gamification' | 'social-feed' | 'wellness';

// ── The original App UI — completely unchanged ────────────
function AppUI() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [notificationCount] = useState(5);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // ── NEW: get real user + logout from auth context ────────
  const { user, logout } = useAuth();
  // Display name: use real name from DB, fall back to 'Sarah Johnson'
  const displayName = user?.name ?? 'Sarah Johnson';
  const initials = displayName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

  // Simplified main navigation - only essential tabs
  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses' as Tab, label: 'My Courses', icon: BookOpen },
    { id: 'calendar' as Tab, label: 'Calendar', icon: CalendarIcon },
    { id: 'registration' as Tab, label: 'Registration', icon: ClipboardList },
    { id: 'advisor' as Tab, label: 'Advisor', icon: User },
    { id: 'resources' as Tab, label: 'Resources', icon: Library },
    { id: 'career' as Tab, label: 'Career', icon: Briefcase },
    { id: 'scholarships' as Tab, label: 'Scholarships', icon: Award },
    { id: 'social-feed' as Tab, label: 'Community', icon: Share2 },
    { id: 'wellness' as Tab, label: 'Wellness', icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <BookOpen className="size-8 text-blue-600" />
              <h1 className="ml-3 font-semibold text-gray-900">Academic Advisory System</h1>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveTab('notifications')}
                className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <Bell className="size-6" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 size-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>
              <div className="relative">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-colors cursor-pointer"
                >
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{displayName}</p>
                    <p className="text-xs text-gray-500">{user?.email ?? 'student@university.edu'}</p>
                  </div>
                  <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 font-medium">{initials}</span>
                  </div>
                  <ChevronDown className={`size-4 text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1" role="menu">
                      <button
                        onClick={() => { setActiveTab('profile'); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center gap-2"
                      >
                        <User className="size-4" />
                        My Profile
                      </button>
                      <button
                        onClick={() => { setActiveTab('transcript'); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center gap-2"
                      >
                        <FileText className="size-4" />
                        Transcript
                      </button>
                      <button
                        onClick={() => { setActiveTab('progress'); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center gap-2"
                      >
                        <TrendingUp className="size-4" />
                        Academic Progress
                      </button>
                      <button
                        onClick={() => { setActiveTab('achievements'); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center gap-2"
                      >
                        <Trophy className="size-4" />
                        Achievements
                      </button>
                      <button
                        onClick={() => { setActiveTab('gamification'); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center gap-2"
                      >
                        <Gamepad2 className="size-4" />
                        Gamification
                      </button>
                      <div className="border-t border-gray-100 my-1"></div>
                      {/* ── NEW: real logout ── */}
                      <button
                        onClick={() => { logout(); setShowProfileMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="size-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-16 z-40 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-1 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="size-5" />
                  <span className="font-medium text-sm">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard onNavigate={(tab) => setActiveTab(tab as Tab)} />}
        {activeTab === 'courses' && <Courses />}
        {activeTab === 'advisor' && <Advisor />}
        {activeTab === 'appointments' && <Appointments />}
        {activeTab === 'progress' && <Progress />}
        {activeTab === 'calendar' && <Calendar />}
        {activeTab === 'resources' && <Resources />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'tutoring' && <Tutoring />}
        {activeTab === 'scholarships' && <Scholarships />}
        {activeTab === 'study-groups' && <StudyGroups />}
        {activeTab === 'career' && <Career />}
        {activeTab === 'registration' && <Registration />}
        {activeTab === 'achievements' && <Achievements />}
        {activeTab === 'transcript' && <Transcript />}
        {activeTab === 'notifications' && <Notifications />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'ai-assistant' && <AIAssistant />}
        {activeTab === 'gamification' && <Gamification />}
        {activeTab === 'social-feed' && <SocialFeed />}
        {activeTab === 'wellness' && <WellnessTracker />}
      </main>

      {/* Floating AI Assistant Button */}
      {activeTab !== 'ai-assistant' && (
        <button
          onClick={() => setActiveTab('ai-assistant')}
          className="fixed bottom-8 right-8 size-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-purple-500/50 hover:scale-110 transition-all flex items-center justify-center group z-50"
          title="AI Assistant"
        >
          <Sparkles className="size-8" />
          <span className="absolute right-full mr-3 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Ask AI Assistant
          </span>
        </button>
      )}
    </div>
  );
}

// ── Root: wrap with AuthProvider, gate behind login ──────
export default function App() {
  return (
    <AuthProvider>
      <AppGate />
    </AuthProvider>
  );
}

function AppGate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-500">
          <BookOpen className="size-6 text-blue-600 animate-pulse" />
          <span className="text-sm font-medium">Loading…</span>
        </div>
      </div>
    );
  }

  if (!user) return <LoginPage />;

  return <AppUI />;
}
