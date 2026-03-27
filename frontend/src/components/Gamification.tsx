import { useState } from 'react';
import { Trophy, Star, Zap, Target, Flame, Award, TrendingUp, Users, BookOpen, Calendar, CheckCircle2, Lock } from 'lucide-react';

export function Gamification() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'daily' | 'weekly' | 'achievements'>('all');

  const studentStats = {
    level: 18,
    xp: 2450,
    xpToNextLevel: 3000,
    streak: 12,
    totalPoints: 18750,
    rank: 'Gold Scholar',
    ranking: 156,
    totalStudents: 5420
  };

  const dailyChallenges = [
    { id: 1, title: 'Complete 3 Study Sessions', progress: 2, total: 3, xp: 50, icon: BookOpen, completed: false },
    { id: 2, title: 'Attend All Classes', progress: 4, total: 4, xp: 100, icon: CheckCircle2, completed: true },
    { id: 3, title: 'Submit Assignment Early', progress: 1, total: 1, xp: 75, icon: Target, completed: true },
    { id: 4, title: 'Join Study Group Session', progress: 0, total: 1, xp: 60, icon: Users, completed: false },
  ];

  const weeklyChallenges = [
    { id: 1, title: 'Maintain 90% Attendance', progress: 85, total: 90, xp: 300, icon: Calendar, completed: false },
    { id: 2, title: 'Complete All Assignments', progress: 7, total: 8, xp: 500, icon: CheckCircle2, completed: false },
    { id: 3, title: 'Study 20 Hours', progress: 16, total: 20, xp: 400, icon: BookOpen, completed: false },
    { id: 4, title: 'Help 3 Peers', progress: 3, total: 3, xp: 250, icon: Users, completed: true },
  ];

  const achievements = [
    { id: 1, title: 'Perfect Attendance', description: 'Attend all classes for a month', icon: Calendar, unlocked: true, rarity: 'gold', date: 'Feb 2026' },
    { id: 2, title: 'Study Warrior', description: 'Study 100 hours in a semester', icon: BookOpen, unlocked: true, rarity: 'gold', date: 'Jan 2026' },
    { id: 3, title: 'Team Player', description: 'Help 50 fellow students', icon: Users, unlocked: true, rarity: 'silver', date: 'Mar 2026' },
    { id: 4, title: 'Early Bird', description: 'Submit 20 assignments early', icon: Zap, unlocked: true, rarity: 'silver', date: 'Feb 2026' },
    { id: 5, title: 'Dean\'s List', description: 'Achieve 3.5+ GPA for 2 semesters', icon: Star, unlocked: true, rarity: 'gold', date: 'Dec 2025' },
    { id: 6, title: 'Knowledge Seeker', description: 'Complete 10 optional courses', icon: BookOpen, unlocked: false, rarity: 'platinum', progress: 6, total: 10 },
    { id: 7, title: 'Perfect Score', description: 'Get 100% on 5 exams', icon: Target, unlocked: false, rarity: 'platinum', progress: 3, total: 5 },
    { id: 8, title: 'Social Butterfly', description: 'Join 10 student organizations', icon: Users, unlocked: false, rarity: 'silver', progress: 7, total: 10 },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex Chen', level: 24, xp: 24500, avatar: 'AC', streak: 45 },
    { rank: 2, name: 'Maria Garcia', level: 23, xp: 23800, avatar: 'MG', streak: 38 },
    { rank: 3, name: 'James Wilson', level: 22, xp: 22100, avatar: 'JW', streak: 31 },
    { rank: 156, name: 'Sarah Johnson (You)', level: 18, xp: 18750, avatar: 'SJ', streak: 12, isCurrentUser: true },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'platinum': return 'from-cyan-400 to-blue-600';
      case 'gold': return 'from-yellow-400 to-orange-500';
      case 'silver': return 'from-gray-300 to-gray-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'platinum': return 'border-cyan-400 shadow-cyan-200';
      case 'gold': return 'border-yellow-400 shadow-yellow-200';
      case 'silver': return 'border-gray-400 shadow-gray-200';
      default: return 'border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-lg p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <Trophy className="size-64" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="size-10" />
            <div>
              <h1 className="text-3xl font-bold">Your Gaming Hub</h1>
              <p className="text-purple-100">Level up your academic journey!</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="size-5" />
                <span className="text-sm opacity-90">Level</span>
              </div>
              <p className="text-3xl font-bold">{studentStats.level}</p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="size-5" />
                <span className="text-sm opacity-90">Streak</span>
              </div>
              <p className="text-3xl font-bold">{studentStats.streak} days</p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="size-5" />
                <span className="text-sm opacity-90">Rank</span>
              </div>
              <p className="text-lg font-bold">{studentStats.rank}</p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="size-5" />
                <span className="text-sm opacity-90">Ranking</span>
              </div>
              <p className="text-lg font-bold">#{studentStats.ranking}</p>
            </div>
          </div>

          {/* XP Progress */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Progress to Level {studentStats.level + 1}</span>
              <span className="text-sm font-semibold">{studentStats.xp} / {studentStats.xpToNextLevel} XP</span>
            </div>
            <div className="h-4 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full transition-all duration-500"
                style={{ width: `${(studentStats.xp / studentStats.xpToNextLevel) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Challenges Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Challenges */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Zap className="size-6 text-blue-600" />
                  <h2 className="font-semibold text-gray-900">Daily Challenges</h2>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {dailyChallenges.filter(c => c.completed).length}/{dailyChallenges.length}
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {dailyChallenges.map(challenge => {
                const Icon = challenge.icon;
                const progress = (challenge.progress / challenge.total) * 100;
                return (
                  <div key={challenge.id} className={`p-4 rounded-lg border-2 ${
                    challenge.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${
                        challenge.completed ? 'bg-green-100' : 'bg-white'
                      }`}>
                        <Icon className={`size-6 ${
                          challenge.completed ? 'text-green-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {challenge.progress}/{challenge.total} completed
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {challenge.completed && (
                              <CheckCircle2 className="size-5 text-green-600" />
                            )}
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                              +{challenge.xp} XP
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              challenge.completed ? 'bg-green-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weekly Challenges */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Target className="size-6 text-purple-600" />
                  <h2 className="font-semibold text-gray-900">Weekly Challenges</h2>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {weeklyChallenges.filter(c => c.completed).length}/{weeklyChallenges.length}
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {weeklyChallenges.map(challenge => {
                const Icon = challenge.icon;
                const progress = (challenge.progress / challenge.total) * 100;
                return (
                  <div key={challenge.id} className={`p-4 rounded-lg border-2 ${
                    challenge.completed ? 'bg-purple-50 border-purple-200' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${
                        challenge.completed ? 'bg-purple-100' : 'bg-white'
                      }`}>
                        <Icon className={`size-6 ${
                          challenge.completed ? 'text-purple-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {challenge.progress}/{challenge.total} completed
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {challenge.completed && (
                              <CheckCircle2 className="size-5 text-purple-600" />
                            )}
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                              +{challenge.xp} XP
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              challenge.completed ? 'bg-purple-500' : 'bg-orange-500'
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Award className="size-6 text-yellow-600" />
                  <h2 className="font-semibold text-gray-900">Achievements</h2>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                  {achievements.filter(a => a.unlocked).length}/{achievements.length}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map(achievement => {
                  const Icon = achievement.icon;
                  return (
                    <div 
                      key={achievement.id} 
                      className={`relative p-4 rounded-lg border-2 ${
                        achievement.unlocked 
                          ? `${getRarityBorder(achievement.rarity)} shadow-lg`
                          : 'border-gray-200 bg-gray-50 opacity-60'
                      }`}
                    >
                      {achievement.unlocked && (
                        <div className={`absolute top-2 right-2 px-2 py-1 bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white text-xs rounded-full font-medium capitalize`}>
                          {achievement.rarity}
                        </div>
                      )}
                      {!achievement.unlocked && (
                        <Lock className="absolute top-2 right-2 size-5 text-gray-400" />
                      )}
                      <div className="flex items-start gap-3">
                        <div className={`p-3 rounded-lg ${
                          achievement.unlocked 
                            ? `bg-gradient-to-r ${getRarityColor(achievement.rarity)}`
                            : 'bg-gray-200'
                        }`}>
                          <Icon className={`size-6 ${
                            achievement.unlocked ? 'text-white' : 'text-gray-500'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                          {achievement.unlocked && achievement.date && (
                            <p className="text-xs text-gray-500 mt-2">Unlocked {achievement.date}</p>
                          )}
                          {!achievement.unlocked && achievement.progress !== undefined && (
                            <div className="mt-2">
                              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                <span>Progress</span>
                                <span>{achievement.progress}/{achievement.total}</span>
                              </div>
                              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-gradient-to-r ${getRarityColor(achievement.rarity)} rounded-full`}
                                  style={{ width: `${(achievement.progress! / achievement.total!) * 100}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden sticky top-24">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Trophy className="size-6 text-orange-600" />
                <h2 className="font-semibold text-gray-900">Leaderboard</h2>
              </div>
            </div>
            <div className="p-6 space-y-3">
              {leaderboard.map(student => (
                <div 
                  key={student.rank}
                  className={`p-4 rounded-lg ${
                    student.isCurrentUser 
                      ? 'bg-blue-50 border-2 border-blue-200' 
                      : student.rank <= 3 
                        ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200'
                        : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center justify-center size-8 rounded-full font-bold ${
                      student.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                      student.rank === 2 ? 'bg-gray-300 text-gray-700' :
                      student.rank === 3 ? 'bg-orange-400 text-orange-900' :
                      student.isCurrentUser ? 'bg-blue-200 text-blue-900' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {student.rank <= 3 ? (
                        <Trophy className="size-4" />
                      ) : (
                        student.rank
                      )}
                    </div>
                    <div className="size-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold">
                      {student.avatar}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${student.isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                        {student.name}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Star className="size-3" />
                          Lvl {student.level}
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="size-3" />
                          {student.streak}d
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{student.xp.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">XP</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                Keep going! You're in the top {Math.round((studentStats.ranking / studentStats.totalStudents) * 100)}% 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
