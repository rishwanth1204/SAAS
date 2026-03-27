import { useState } from 'react';
import { Users, Plus, Search, MapPin, Clock, Calendar, MessageSquare, UserPlus } from 'lucide-react';

interface StudyGroup {
  id: string;
  name: string;
  course: string;
  members: number;
  maxMembers: number;
  schedule: string;
  location: string;
  nextMeeting: string;
  description: string;
  organizer: string;
  isJoined: boolean;
}

export function StudyGroups() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const studyGroups: StudyGroup[] = [
    {
      id: '1',
      name: 'Data Structures Mastery',
      course: 'CS 301',
      members: 5,
      maxMembers: 8,
      schedule: 'Tuesdays & Thursdays, 6:00 PM',
      location: 'Library, Room 203',
      nextMeeting: '2026-02-06',
      description: 'Focused on solving complex data structure problems and preparing for exams.',
      organizer: 'Alex Chen',
      isJoined: true
    },
    {
      id: '2',
      name: 'Web Dev Workshop',
      course: 'CS 320',
      members: 6,
      maxMembers: 10,
      schedule: 'Mondays, 5:00 PM',
      location: 'Student Center, Room 102',
      nextMeeting: '2026-02-10',
      description: 'Building real-world web applications together. Covering React, Node.js, and databases.',
      organizer: 'James Wilson',
      isJoined: false
    },
    {
      id: '3',
      name: 'Algorithm Study Circle',
      course: 'CS 340',
      members: 4,
      maxMembers: 6,
      schedule: 'Wednesdays, 7:00 PM',
      location: 'Online (Zoom)',
      nextMeeting: '2026-02-12',
      description: 'Weekly algorithm challenges and whiteboard practice for technical interviews.',
      organizer: 'Sarah Martinez',
      isJoined: true
    },
    {
      id: '4',
      name: 'Database Design & SQL',
      course: 'CS 305',
      members: 7,
      maxMembers: 8,
      schedule: 'Fridays, 4:00 PM',
      location: 'Computer Lab 2',
      nextMeeting: '2026-02-07',
      description: 'Hands-on practice with database design, normalization, and complex SQL queries.',
      organizer: 'Emily Zhang',
      isJoined: false
    },
    {
      id: '5',
      name: 'OS Concepts Deep Dive',
      course: 'CS 350',
      members: 3,
      maxMembers: 6,
      schedule: 'Saturdays, 2:00 PM',
      location: 'Library, Study Room A',
      nextMeeting: '2026-02-08',
      description: 'Understanding operating system internals, processes, threads, and memory management.',
      organizer: 'David Kim',
      isJoined: false
    },
    {
      id: '6',
      name: 'Exam Prep Squad',
      course: 'CS 301',
      members: 8,
      maxMembers: 10,
      schedule: 'Daily, 3:00 PM',
      location: 'Library, 2nd Floor',
      nextMeeting: '2026-02-05',
      description: 'Intensive exam preparation with practice problems, quizzes, and review sessions.',
      organizer: 'Lisa Thompson',
      isJoined: false
    }
  ];

  const myGroups = studyGroups.filter(group => group.isJoined);
  const availableGroups = studyGroups.filter(group => !group.isJoined);

  const filteredGroups = availableGroups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Study Groups</h2>
            <p className="text-sm text-gray-500 mt-1">Join or create study groups to collaborate with peers</p>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
          >
            <Plus className="size-4" />
            Create Group
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search study groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Create Group Form */}
      {showCreateForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Create New Study Group</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
              <input
                type="text"
                placeholder="e.g., Algorithm Warriors"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>CS 301 - Data Structures</option>
                <option>CS 305 - Database Systems</option>
                <option>CS 320 - Web Development</option>
                <option>CS 340 - Algorithms</option>
                <option>CS 350 - Operating Systems</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Schedule</label>
              <input
                type="text"
                placeholder="e.g., Mondays 5:00 PM"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                placeholder="e.g., Library Room 203"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Members</label>
              <input
                type="number"
                placeholder="8"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Next Meeting</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                rows={3}
                placeholder="Describe the group's focus and goals..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Create Group
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* My Groups */}
      {myGroups.length > 0 && (
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">My Study Groups ({myGroups.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myGroups.map(group => (
              <div key={group.id} className="bg-white rounded-lg border-2 border-blue-200 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{group.name}</h4>
                    <p className="text-sm text-gray-600 mt-0.5">{group.course}</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                    Joined
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{group.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="size-4" />
                    <span>{group.members}/{group.maxMembers} members</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="size-4" />
                    <span>{group.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="size-4" />
                    <span>{group.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="size-4" />
                    <span>Next: {new Date(group.nextMeeting).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-2">
                    <MessageSquare className="size-4" />
                    Group Chat
                  </button>
                  <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Leave
                  </button>
                </div>

                <p className="text-xs text-gray-500 mt-3">Organized by {group.organizer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Groups */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">
          Available Groups ({filteredGroups.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGroups.map(group => (
            <div key={group.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{group.name}</h4>
                  <p className="text-sm text-gray-600 mt-0.5">{group.course}</p>
                </div>
                {group.members >= group.maxMembers ? (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                    Full
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                    Open
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-4">{group.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="size-4" />
                  <span>{group.members}/{group.maxMembers} members</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 ml-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="size-4" />
                  <span>{group.schedule}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="size-4" />
                  <span>{group.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="size-4" />
                  <span>Next: {new Date(group.nextMeeting).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  disabled={group.members >= group.maxMembers}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <UserPlus className="size-4" />
                  Join Group
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  Details
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-3">Organized by {group.organizer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white">
        <h3 className="text-xl font-semibold mb-3">✨ Benefits of Study Groups</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-green-50">
          <div>
            <p className="font-medium mb-1">🧠 Collaborative Learning</p>
            <p className="text-sm">Learn from peers and gain different perspectives</p>
          </div>
          <div>
            <p className="font-medium mb-1">💪 Stay Motivated</p>
            <p className="text-sm">Regular meetings keep you accountable and on track</p>
          </div>
          <div>
            <p className="font-medium mb-1">🎯 Better Results</p>
            <p className="text-sm">Students in study groups typically perform 10-15% better</p>
          </div>
        </div>
      </div>
    </div>
  );
}
