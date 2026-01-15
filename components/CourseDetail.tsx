
import React, { useState } from 'react';
import { Course } from '../types';

interface CourseDetailProps {
  course: Course;
  onEnroll: (course: Course) => void;
  onWatch: () => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, onEnroll, onWatch }) => {
  const [openChapter, setOpenChapter] = useState<string | null>(course.chapters[0]?.id || null);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="navy-bg text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-2/3">
              <nav className="flex space-x-2 text-blue-200 text-xs font-bold uppercase tracking-wider mb-6">
                <span>Courses</span> <span>/</span> <span>Clinical</span>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{course.title}</h1>
              <p className="text-lg text-blue-100 mb-8 max-w-2xl">{course.description}</p>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center">
                  <span className="text-yellow-400 mr-2 text-xl">★ ★ ★ ★ ★</span>
                  <span className="font-bold">4.9 (230 ratings)</span>
                </div>
                <div className="text-blue-100">Mentor: <span className="text-white font-bold">{course.mentor}</span></div>
                <div className="text-blue-100">Duration: <span className="text-white font-bold">{course.duration}</span></div>
              </div>
            </div>
            <div className="md:w-1/3 w-full">
              <div className="bg-white rounded-3xl p-8 shadow-2xl text-[#002147]">
                <div className="text-4xl font-extrabold mb-6">£{course.price}</div>
                <button 
                  onClick={() => onEnroll(course)}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg mb-4"
                >
                  Enroll Now
                </button>
                <button className="w-full border-2 border-gray-200 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">
                  Gift this Course
                </button>
                <div className="mt-6 space-y-3 text-sm text-gray-500">
                  <p>✓ 12 Verifiable CPD Hours</p>
                  <p>✓ Downloadable Resources</p>
                  <p>✓ Lifetime Access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* Syllabus */}
          <section className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-12">
            <h2 className="text-2xl font-bold text-[#002147] mb-8">Course Curriculum</h2>
            <div className="space-y-4">
              {course.chapters.length > 0 ? (
                course.chapters.map((chapter) => (
                  <div key={chapter.id} className="border border-gray-100 rounded-2xl overflow-hidden">
                    <button 
                      onClick={() => setOpenChapter(openChapter === chapter.id ? null : chapter.id)}
                      className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                    >
                      <span className="font-bold text-[#002147]">{chapter.title}</span>
                      <span className="text-gray-400">{openChapter === chapter.id ? '−' : '+'}</span>
                    </button>
                    {openChapter === chapter.id && (
                      <div className="bg-white">
                        {chapter.lessons.map((lesson) => (
                          <div key={lesson.id} className="flex items-center justify-between p-4 border-t border-gray-50 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-center">
                              <div className={`w-2 h-2 rounded-full mr-4 ${lesson.isLocked ? 'bg-gray-300' : 'bg-blue-500'}`}></div>
                              <div>
                                <h4 className="text-sm font-semibold text-gray-700">{lesson.title}</h4>
                                <span className="text-xs text-gray-400">{lesson.duration}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <button onClick={onWatch} className="text-xs font-bold text-blue-600 hover:underline">Watch Preview</button>
                              <button className="px-3 py-1.5 bg-gray-100 text-gray-500 rounded text-xs font-bold hover:bg-gray-200">Notes</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-400 italic">Curriculum details coming soon.</div>
              )}
            </div>
          </section>

          {/* About Mentor */}
          <section className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-[#002147] mb-8">Meet the Mentor</h2>
            <div className="flex items-start gap-6">
              <img src={`https://picsum.photos/seed/${course.mentor}/200`} className="w-24 h-24 rounded-2xl object-cover" alt={course.mentor} />
              <div>
                <h3 className="text-xl font-bold text-[#002147] mb-2">{course.mentor}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-4">GDC Specialist in Restorative Dentistry</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Dr. {course.mentor.split(' ')[1]} has over 15 years of clinical experience in London. He is a frequent speaker at BDA conferences and has mentored hundreds of students through DentEd UK.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-[#002147] text-white rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6">What you'll learn</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">✓</span>
                <span>Advanced isolation techniques for posterior restorations.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">✓</span>
                <span>Managing complex periodontal cases under new classifications.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">✓</span>
                <span>Evidence-based decision making for rotary vs manual endo.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">✓</span>
                <span>Professional clinical photography workflows.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
