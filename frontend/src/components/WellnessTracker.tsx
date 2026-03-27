import { useState } from 'react';
import { Heart, Brain, Moon, Activity, Coffee, Smile, Frown, Meh, TrendingUp, TrendingDown, Calendar, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function WellnessTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [todayStress, setTodayStress] = useState(3);

  const weeklyData = [
    { day: 'Mon', mood: 4, stress: 3, sleep: 7, study: 5, energy: 4 },
    { day: 'Tue', mood: 3, stress: 4, sleep: 6, study: 6, energy: 3 },
    { day: 'Wed', mood: 5, stress: 2, sleep: 8, study: 4, energy: 5 },
    { day: 'Thu', mood: 4, stress: 3, sleep: 7, study: 5, energy: 4 },
    { day: 'Fri', mood: 5, stress: 2, sleep: 7, study: 3, energy: 5 },
    { day: 'Sat', mood: 5, stress: 1, sleep: 9, study: 2, energy: 5 },
    { day: 'Sun', mood: 4, stress: 2, sleep: 8, study: 4, energy: 4 },
  ];

  const wellnessScore = [
    { category: 'Mental Health', score: 85 },
    { category: 'Physical Health', score: 75 },
    { category: 'Sleep Quality', score: 80 },
    { category: 'Study Balance', score: 70 },
    { category: 'Social Life', score: 65 },
    { category: 'Stress Management', score: 78 },
  ];

  const dailyHabits = [
    { habit: 'Morning Exercise', completed: true, streak: 8 },
    { habit: 'Meditation (10 min)', completed: true, streak: 12 },
    { habit: '8 Hours Sleep', completed: false, streak: 5 },
    { habit: 'Healthy Meals', completed: true, streak: 15 },
    { habit: 'Screen Time < 2hrs', completed: false, streak: 3 },
    { habit: 'Social Activity', completed: true, streak: 6 },
  ];

  const moodOptions = [
    { emoji: '😄', label: 'Excellent', value: 5, color: 'bg-green-500' },
    { emoji: '🙂', label: 'Good', value: 4, color: 'bg-blue-500' },
    { emoji: '😐', label: 'Okay', value: 3, color: 'bg-yellow-500' },
    { emoji: '😕', label: 'Not Great', value: 2, color: 'bg-orange-500' },
    { emoji: '😢', label: 'Struggling', value: 1, color: 'bg-red-500' },
  ];

  const insights = [
    { 
      icon: TrendingUp, 
      title: 'Mood Improving', 
      description: 'Your mood score increased 15% this week!',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    { 
      icon: Moon, 
      title: 'Sleep Pattern', 
      description: 'You averaged 7.4 hours of sleep this week.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      icon: Brain, 
      title: 'Stress Alert', 
      description: 'Stress peaks on Tuesdays. Consider lighter schedule.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    { 
      icon: Activity, 
      title: 'Energy Levels', 
      description: 'Best energy on weekends. Optimize study time.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
  ];

  const resources = [
    { title: 'Campus Counseling', description: 'Free sessions available', available: 'Walk-in 9-5 PM' },
    { title: 'Wellness Workshops', description: 'Stress management & mindfulness', available: 'Every Wednesday' },
    { title: 'Fitness Classes', description: 'Yoga, meditation, cardio', available: 'Daily 6-8 AM' },
    { title: '24/7 Crisis Line', description: 'Immediate support available', available: 'Call: (555) 123-4567' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 rounded-lg p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <Heart className="size-10" />
          <div>
            <h1 className="text-3xl font-bold">Wellness Tracker</h1>
            <p className="text-green-100 mt-1">Monitor your mental and physical wellbeing</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Smile className="size-6 mb-2" />
            <p className="text-2xl font-bold">4.3/5</p>
            <p className="text-sm text-green-100">Avg Mood</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Moon className="size-6 mb-2" />
            <p className="text-2xl font-bold">7.4h</p>
            <p className="text-sm text-green-100">Avg Sleep</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Activity className="size-6 mb-2" />
            <p className="text-2xl font-bold">76%</p>
            <p className="text-sm text-green-100">Wellness Score</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Brain className="size-6 mb-2" />
            <p className="text-2xl font-bold">Low</p>
            <p className="text-sm text-green-100">Stress Level</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mood Check-in */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Smile className="size-5 text-blue-600" />
              How are you feeling today?
            </h2>
            <div className="grid grid-cols-5 gap-3">
              {moodOptions.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.label)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedMood === mood.label
                      ? `${mood.color} border-current text-white scale-105`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <p className="text-xs font-medium">{mood.label}</p>
                </button>
              ))}
            </div>
            {selectedMood && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  ✅ Mood logged! You're feeling <span className="font-semibold">{selectedMood}</span> today.
                </p>
              </div>
            )}
          </div>

          {/* Stress Level */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Brain className="size-5 text-purple-600" />
              Current Stress Level
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 w-20">Low</span>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={todayStress}
                  onChange={(e) => setTodayStress(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm text-gray-600 w-20 text-right">High</span>
              </div>
              <div className="flex justify-between">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-12 w-12 rounded-lg ${
                      todayStress >= level
                        ? level <= 2 ? 'bg-green-500' : level === 3 ? 'bg-yellow-500' : 'bg-red-500'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-center text-sm font-medium text-gray-700">
                Stress Level: {todayStress === 1 ? 'Very Low' : todayStress === 2 ? 'Low' : todayStress === 3 ? 'Moderate' : todayStress === 4 ? 'High' : 'Very High'}
              </p>
            </div>
          </div>

          {/* Weekly Trends */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="size-5 text-green-600" />
              Weekly Wellness Trends
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="mood" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Mood" />
                <Area type="monotone" dataKey="energy" stackId="1" stroke="#10b981" fill="#10b981" name="Energy" />
                <Area type="monotone" dataKey="sleep" stackId="2" stroke="#8b5cf6" fill="#8b5cf6" name="Sleep (hrs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Study vs Rest Balance */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Coffee className="size-5 text-orange-600" />
              Study vs Rest Balance
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="study" fill="#f59e0b" name="Study Hours" />
                <Bar dataKey="sleep" fill="#6366f1" name="Sleep Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Wellness Score Radar */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Activity className="size-5 text-blue-600" />
              Overall Wellness Score
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={wellnessScore}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Wellness" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Daily Habits */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="size-5 text-green-600" />
              Daily Habits
            </h2>
            <div className="space-y-3">
              {dailyHabits.map((habit, idx) => (
                <div key={idx} className={`p-3 rounded-lg border ${
                  habit.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <p className={`font-medium text-sm ${
                      habit.completed ? 'text-green-900' : 'text-gray-700'
                    }`}>
                      {habit.habit}
                    </p>
                    {habit.completed && <CheckCircle2 className="size-5 text-green-600" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Activity className="size-3" />
                    <span>{habit.streak} day streak</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">AI Insights</h2>
            <div className="space-y-3">
              {insights.map((insight, idx) => {
                const Icon = insight.icon;
                return (
                  <div key={idx} className={`p-3 ${insight.bgColor} rounded-lg`}>
                    <div className="flex items-start gap-2 mb-1">
                      <Icon className={`size-5 ${insight.color}`} />
                      <h3 className="font-medium text-sm text-gray-900">{insight.title}</h3>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">{insight.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resources */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Heart className="size-5 text-red-600" />
              Support Resources
            </h2>
            <div className="space-y-3">
              {resources.map((resource, idx) => (
                <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-medium text-sm text-gray-900 mb-1">{resource.title}</h3>
                  <p className="text-xs text-gray-600 mb-2">{resource.description}</p>
                  <p className="text-xs text-blue-700 font-medium">{resource.available}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
