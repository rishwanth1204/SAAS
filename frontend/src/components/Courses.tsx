import { BookOpen, Clock, MapPin, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { studentApi, type Course as ApiCourse } from '../lib/api';

interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  credits: number;
  schedule: string;
  location: string;
  grade: string;
  progress: number;
  description?: string;
  materials?: string[];
}

export function Courses() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showMaterials, setShowMaterials] = useState(false);
  const [materialsCourse, setMaterialsCourse] = useState<Course | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await studentApi.getMe();
        const mapped = (res.data.courses || []).map((course: ApiCourse) => ({
          id: course._id,
          code: course.code,
          name: course.name,
          instructor: 'TBA',
          credits: course.credits,
          schedule: `${course.semester} ${course.year}`,
          location: 'TBA',
          grade: course.grade,
          progress: course.status === 'completed' ? 100 : course.status === 'in-progress' ? 65 : 0,
          description: `${course.code} (${course.semester} ${course.year})`,
          materials: [],
        }));
        setCourses(mapped);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load courses';
        setError(message);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const gpa = 3.75;

  if (loading) {
    return <div className="text-sm text-gray-600">Loading courses from database...</div>;
  }

  if (error) {
    return <div className="text-sm text-red-600">Unable to load courses: {error}</div>;
  }

  if (courses.length === 0) {
    return <div className="text-sm text-gray-600">No courses found in MongoDB for this student.</div>;
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Spring 2026 Semester</h2>
            <p className="text-sm text-gray-500 mt-1">
              {courses.length} courses • {totalCredits} credits
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Current GPA</p>
            <p className="text-2xl font-semibold text-gray-900">{gpa.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Course List */}
      <div className="grid grid-cols-1 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="size-6 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-gray-900">{course.name}</h3>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                      {course.code}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <User className="size-4" />
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="size-4" />
                      <span>{course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="size-4" />
                      <span>{course.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold text-gray-900">{course.grade}</p>
                <p className="text-xs text-gray-500 mt-1">{course.credits} Credits</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Course Progress</span>
                <span className="text-gray-900 font-medium">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium" onClick={() => setSelectedCourse(course)}>
                View Details
              </button>
              <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => { setShowMaterials(true); setMaterialsCourse(course); }}>
                Course Materials
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{selectedCourse.name}</h3>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => setSelectedCourse(null)}>
                <X className="size-4" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">{selectedCourse.description}</p>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="size-6 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-gray-900">{selectedCourse.name}</h3>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                    {selectedCourse.code}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="size-4" />
                    <span>{selectedCourse.instructor}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="size-4" />
                    <span>{selectedCourse.schedule}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="size-4" />
                    <span>{selectedCourse.location}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Course Progress</span>
                <span className="text-gray-900 font-medium">{selectedCourse.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${selectedCourse.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Course Materials Modal */}
      {showMaterials && materialsCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Course Materials for {materialsCourse.name}</h3>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => { setShowMaterials(false); setMaterialsCourse(null); }}>
                <X className="size-4" />
              </button>
            </div>
            <ul className="list-disc list-inside">
              {materialsCourse.materials?.map((material, index) => (
                <li key={index} className="text-sm text-gray-500 mb-2">{material}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}