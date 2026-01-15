
import React, { useState } from 'react';
import { Course } from '../types';

const LecturePlayer: React.FC<{ course: Course; onBack: () => void }> = ({ course, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-900 overflow-hidden">
      {/* Sidebar - Curriculum */}
      <div className="w-full lg:w-80 bg-gray-900 border-r border-gray-800 flex flex-col order-2 lg:order-1 overflow-y-auto">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <button onClick={onBack} className="text-gray-400 hover:text-white flex items-center gap-2">
            <span>←</span> <span className="text-sm font-semibold">Exit Course</span>
          </button>
        </div>
        <div className="p-4">
          <h3 className="text-white font-bold mb-4 px-2">Course Curriculum</h3>
          {course.chapters.map(chapter => (
            <div key={chapter.id} className="mb-4">
              <div className="bg-gray-800/50 p-3 rounded-lg text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                {chapter.title}
              </div>
              <div className="space-y-1">
                {chapter.lessons.map((lesson, idx) => (
                  <button 
                    key={lesson.id}
                    className={`w-full flex items-center p-3 rounded-xl transition-colors text-left ${idx === 0 ? 'bg-blue-600/20 border border-blue-600/30' : 'hover:bg-gray-800 text-gray-400'}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] mr-3 ${idx === 0 ? 'bg-blue-600 text-white' : 'bg-gray-700'}`}>
                      {idx + 1}
                    </div>
                    <div className="flex-grow">
                      <p className={`text-sm font-medium ${idx === 0 ? 'text-white' : ''}`}>{lesson.title}</p>
                      <p className="text-[10px] opacity-60">{lesson.duration}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Player Area */}
      <div className="flex-grow flex flex-col order-1 lg:order-2 bg-black overflow-y-auto">
        <div className="aspect-video bg-gray-800 relative group">
          <div className="absolute inset-0 flex items-center justify-center cursor-pointer">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
            </div>
          </div>
          {/* Mock controls overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-4">
               <button className="text-xl">⏸</button>
               <div className="w-64 h-1.5 bg-gray-600 rounded-full overflow-hidden">
                 <div className="w-1/3 h-full bg-blue-600"></div>
               </div>
               <span className="text-xs font-mono">12:34 / 45:00</span>
            </div>
            <div className="flex gap-4">
              <button className="text-sm font-bold">1x</button>
              <button className="text-xl">⛶</button>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-50 flex-grow min-h-[400px]">
          <div className="flex border-b border-gray-200 mb-8">
            {['overview', 'notes', 'discussion', 'quiz'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 capitalize font-bold text-sm transition-all border-b-2 -mb-[2px] ${
                  activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="max-w-4xl">
            {activeTab === 'overview' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-[#002147] mb-4">Principles of Enamel Bonding</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  In this session, we dive deep into the micro-architecture of tooth enamel and how modern bonding agents interact at a molecular level. We'll explore phosphoric acid etching techniques, prism structure, and clinical troubleshooting.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <h4 className="text-xs font-bold text-blue-600 uppercase mb-1">Key Concept</h4>
                    <p className="text-sm font-semibold">Macro vs Micro Tagging</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <h4 className="text-xs font-bold text-blue-600 uppercase mb-1">Duration</h4>
                    <p className="text-sm font-semibold">45 Minutes</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="animate-fade-in bg-white p-8 rounded-3xl shadow-sm">
                {!quizSubmitted ? (
                  <>
                    <h3 className="text-xl font-bold text-[#002147] mb-6">Quick Knowledge Check</h3>
                    <div className="space-y-6">
                      <div>
                        <p className="font-bold mb-4">1. What is the optimal etching time for permanent enamel?</p>
                        <div className="space-y-2">
                          {['5 seconds', '15-30 seconds', '60 seconds', 'No etching required'].map((opt, i) => (
                            <label key={i} className="flex items-center p-3 rounded-xl border border-gray-100 hover:bg-blue-50 cursor-pointer">
                              <input type="radio" name="q1" className="mr-3" />
                              <span className="text-sm">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <button 
                        onClick={() => setQuizSubmitted(true)}
                        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                      >
                        Submit Answers
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">✓</div>
                    <h3 className="text-2xl font-bold text-[#002147] mb-2">Well Done!</h3>
                    <p className="text-gray-500 mb-8">You scored 10/10 on this module's quiz.</p>
                    <button onClick={() => setQuizSubmitted(false)} className="text-blue-600 font-bold hover:underline">Retake Quiz</button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="bg-blue-50 p-8 rounded-3xl flex justify-between items-center border border-blue-100">
                <div>
                  <h4 className="font-bold text-[#002147]">Lesson Handouts</h4>
                  <p className="text-sm text-gray-500">Full presentation slides and clinical cheat sheet (PDF).</p>
                </div>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold shadow-sm hover:shadow-md transition-all">
                  Download (4.2MB)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturePlayer;
