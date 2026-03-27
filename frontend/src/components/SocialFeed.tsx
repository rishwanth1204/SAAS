import { useState } from 'react';
import { Heart, MessageCircle, Share2, BookOpen, Trophy, Users, TrendingUp, Award, Flame, Star, Send, Image, Smile } from 'lucide-react';

interface Post {
  id: string;
  user: {
    name: string;
    avatar: string;
    level: number;
    major: string;
  };
  type: 'achievement' | 'study_tip' | 'resource' | 'milestone' | 'question';
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  tags?: string[];
  achievement?: {
    title: string;
    icon: any;
    rarity: string;
  };
}

export function SocialFeed() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'achievements' | 'tips' | 'questions'>('all');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      user: { name: 'Alex Chen', avatar: 'AC', level: 24, major: 'Computer Science' },
      type: 'achievement',
      content: 'Just unlocked the "Perfect Score" achievement by getting 100% on my Algorithms exam! Consistency and practice problems really paid off! 🎉',
      timestamp: '2 hours ago',
      likes: 156,
      comments: 23,
      shares: 12,
      isLiked: false,
      tags: ['Achievement', 'Algorithms', 'CS'],
      achievement: { title: 'Perfect Score', icon: Trophy, rarity: 'gold' }
    },
    {
      id: '2',
      user: { name: 'Maria Garcia', avatar: 'MG', level: 23, major: 'Biology' },
      type: 'study_tip',
      content: 'Study tip: Use the Feynman Technique! Explain concepts in simple terms as if teaching someone else. If you can\'t explain it simply, you don\'t understand it well enough. Game changer for my Bio exams! 📚',
      timestamp: '4 hours ago',
      likes: 234,
      comments: 45,
      shares: 78,
      isLiked: true,
      tags: ['Study Tips', 'Learning', 'Biology']
    },
    {
      id: '3',
      user: { name: 'James Wilson', avatar: 'JW', level: 22, major: 'Mathematics' },
      type: 'milestone',
      content: 'Reached Level 22 and maintained my 12-day streak! Small consistent efforts lead to big results. Who else is on a study streak? Drop your streak count below! 🔥',
      timestamp: '6 hours ago',
      likes: 189,
      comments: 67,
      shares: 15,
      isLiked: true,
      tags: ['Milestone', 'Motivation']
    },
    {
      id: '4',
      user: { name: 'Emma Thompson', avatar: 'ET', level: 20, major: 'Chemistry' },
      type: 'resource',
      content: 'Found an amazing resource! Khan Academy has free practice problems for Organic Chemistry with step-by-step solutions. Helped me improve from B to A. Sharing the link in comments! 🧪',
      timestamp: '8 hours ago',
      likes: 312,
      comments: 89,
      shares: 156,
      isLiked: false,
      tags: ['Resources', 'Chemistry', 'Study Materials']
    },
    {
      id: '5',
      user: { name: 'David Lee', avatar: 'DL', level: 19, major: 'Physics' },
      type: 'question',
      content: 'Quick question: What\'s your best strategy for memorizing formulas? I have a Physics exam next week and struggling with formula retention. Any tips appreciated! 🤔',
      timestamp: '10 hours ago',
      likes: 45,
      comments: 92,
      shares: 8,
      isLiked: false,
      tags: ['Question', 'Physics', 'Exam Prep']
    },
    {
      id: '6',
      user: { name: 'Sarah Johnson', avatar: 'SJ', level: 18, major: 'Computer Science' },
      type: 'achievement',
      content: 'Completed my first major project in Data Structures! Built a full binary search tree implementation. Feeling accomplished! Thanks to my study group for the support! 💻',
      timestamp: '1 day ago',
      likes: 178,
      comments: 34,
      shares: 19,
      isLiked: true,
      tags: ['Achievement', 'CS', 'Project'],
      achievement: { title: 'Project Complete', icon: Award, rarity: 'silver' }
    },
  ]);

  const [newPostContent, setNewPostContent] = useState('');

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const filteredPosts = posts.filter(post => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'achievements') return post.type === 'achievement' || post.type === 'milestone';
    if (activeFilter === 'tips') return post.type === 'study_tip' || post.type === 'resource';
    if (activeFilter === 'questions') return post.type === 'question';
    return true;
  });

  const getPostIcon = (type: string) => {
    switch (type) {
      case 'achievement': return Trophy;
      case 'study_tip': return BookOpen;
      case 'resource': return Star;
      case 'milestone': return TrendingUp;
      case 'question': return MessageCircle;
      default: return BookOpen;
    }
  };

  const getPostColor = (type: string) => {
    switch (type) {
      case 'achievement': return 'bg-yellow-50 border-yellow-200';
      case 'study_tip': return 'bg-blue-50 border-blue-200';
      case 'resource': return 'bg-purple-50 border-purple-200';
      case 'milestone': return 'bg-green-50 border-green-200';
      case 'question': return 'bg-orange-50 border-orange-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <Users className="size-10" />
          <div>
            <h1 className="text-3xl font-bold">Student Social Feed</h1>
            <p className="text-blue-100 mt-1">Connect, share, and learn together</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Trophy className="size-6 mb-2" />
            <p className="text-2xl font-bold">234</p>
            <p className="text-sm text-blue-100">Achievements Shared</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <BookOpen className="size-6 mb-2" />
            <p className="text-2xl font-bold">567</p>
            <p className="text-sm text-blue-100">Study Tips</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Star className="size-6 mb-2" />
            <p className="text-2xl font-bold">892</p>
            <p className="text-sm text-blue-100">Resources Shared</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <Users className="size-6 mb-2" />
            <p className="text-2xl font-bold">1.2k</p>
            <p className="text-sm text-blue-100">Active Students</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Create Post */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex gap-4">
              <div className="size-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                SJ
              </div>
              <div className="flex-1">
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Share your achievements, tips, or ask questions..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Image className="size-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Smile className="size-5" />
                    </button>
                  </div>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
                    <Send className="size-4" />
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white rounded-lg border border-gray-200 p-2">
            <div className="flex gap-2">
              {[
                { id: 'all' as const, label: 'All Posts', icon: Users },
                { id: 'achievements' as const, label: 'Achievements', icon: Trophy },
                { id: 'tips' as const, label: 'Tips & Resources', icon: BookOpen },
                { id: 'questions' as const, label: 'Questions', icon: MessageCircle },
              ].map(filter => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="size-4" />
                    <span className="font-medium text-sm hidden sm:inline">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {filteredPosts.map(post => {
              const PostTypeIcon = getPostIcon(post.type);
              return (
                <div key={post.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  {/* Post Header */}
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                        {post.user.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                            <p className="text-sm text-gray-500">
                              {post.user.major} • Level {post.user.level} • {post.timestamp}
                            </p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getPostColor(post.type)}`}>
                            <PostTypeIcon className="size-3" />
                            <span className="capitalize">{post.type.replace('_', ' ')}</span>
                          </div>
                        </div>

                        {/* Achievement Badge */}
                        {post.achievement && (
                          <div className={`mt-3 p-3 rounded-lg border-2 inline-flex items-center gap-2 ${
                            post.achievement.rarity === 'gold' ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-100 border-gray-300'
                          }`}>
                            <post.achievement.icon className={`size-5 ${
                              post.achievement.rarity === 'gold' ? 'text-yellow-600' : 'text-gray-600'
                            }`} />
                            <span className="font-semibold text-sm">{post.achievement.title}</span>
                          </div>
                        )}

                        {/* Content */}
                        <p className="text-gray-700 mt-3 leading-relaxed">{post.content}</p>

                        {/* Tags */}
                        {post.tags && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {post.tags.map((tag, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="border-t border-gray-200 px-6 py-3 flex items-center gap-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-2 transition-colors ${
                        post.isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                      }`}
                    >
                      <Heart className={`size-5 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                      <MessageCircle className="size-5" />
                      <span className="font-medium">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition-colors">
                      <Share2 className="size-5" />
                      <span className="font-medium">{post.shares}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Trending Topics */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Flame className="size-5 text-orange-500" />
              Trending Topics
            </h2>
            <div className="space-y-3">
              {[
                { tag: 'FinalExamPrep', posts: 245 },
                { tag: 'StudyTips', posts: 189 },
                { tag: 'ProjectHelp', posts: 156 },
                { tag: 'CareerAdvice', posts: 134 },
                { tag: 'Scholarships', posts: 98 },
              ].map((topic, idx) => (
                <button
                  key={idx}
                  className="w-full p-3 bg-gray-50 hover:bg-blue-50 rounded-lg text-left transition-colors group"
                >
                  <p className="font-medium text-gray-900 group-hover:text-blue-600">
                    #{topic.tag}
                  </p>
                  <p className="text-sm text-gray-500">{topic.posts} posts</p>
                </button>
              ))}
            </div>
          </div>

          {/* Top Contributors */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="size-5 text-yellow-500" />
              Top Contributors
            </h2>
            <div className="space-y-3">
              {[
                { name: 'Alex Chen', avatar: 'AC', contributions: 127, level: 24 },
                { name: 'Maria Garcia', avatar: 'MG', contributions: 113, level: 23 },
                { name: 'James Wilson', avatar: 'JW', contributions: 98, level: 22 },
              ].map((contributor, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="size-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {contributor.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{contributor.name}</p>
                    <p className="text-xs text-gray-500">Level {contributor.level}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-blue-600">{contributor.contributions}</p>
                    <p className="text-xs text-gray-500">posts</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
