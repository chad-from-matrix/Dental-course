
import React from 'react';
import { COURSES } from '../constants';

const StudentDashboard: React.FC<{ user: any; onLogout: () => void; onContinue: () => void }> = ({ user, onLogout, onContinue }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col p-6 sticky top-20 h-[calc(100vh-80px)]">
        <div className="mb-10 text-center">
          <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {user.name[0]}
          </div>
          <h4 className="font-bold text-[#002147]">{user.name}</h4>
          <p className="text-xs text-gray-400">Dental Student · Year 4</p>
        </div>
        
        <div className="space-y-2 flex-grow">
          {['My Courses', 'Live Classes', 'Downloads', 'Billing History', 'Profile'].map((item) => (
            <button
              key={item}
              className={`w-full text-left p-4 rounded-xl text-sm font-bold transition-all ${
                item === 'My Courses' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50 hover:text-[#002147]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button 
          onClick={onLogout}
          className="w-full text-left p-4 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
        >
          Logout Session
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-8">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#002147]">Welcome back, {user.name.split(' ')[0]}</h1>
            <p className="text-gray-500 mt-1">Ready to continue your journey to clinical excellence?</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center min-w-[120px]">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CPD Hours</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center min-w-[120px]">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Completed</div>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <h2 className="text-xl font-bold text-[#002147] mb-6">Enrolled Courses</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {COURSES.slice(0, 2).map((course, idx) => (
              <div key={course.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex gap-6 items-center">
                <img src={course.image} className="w-32 h-32 rounded-2xl object-cover" />
                <div className="flex-grow">
                  <h4 className="font-bold text-[#002147] mb-2">{course.title}</h4>
                  <div className="mb-4">
                    <div className="flex justify-between text-[10px] font-bold mb-1 uppercase tracking-widest text-gray-400">
                      <span>Progress</span>
                      <span>{idx === 0 ? '65%' : '12%'}</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: idx === 0 ? '65%' : '12%' }}></div>
                    </div>
                  </div>
                  <button 
                    onClick={onContinue}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
                  >
                    Continue Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#002147] mb-6">Upcoming Events</h2>
          <div className="bg-[#002147] rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-md">
              <span className="inline-block px-3 py-1 bg-red-600 rounded text-[10px] font-bold uppercase mb-4">Live Soon</span>
              <h3 className="text-2xl font-bold mb-3">Live Case Discussion: Vertical Prep</h3>
              <p className="text-blue-200 text-sm">Join Dr. Graham for a live surgery broadcast followed by a Q&A session on soft tissue management.</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-blue-400 font-bold uppercase mb-2">Starts In</p>
              <div className="text-3xl font-bold font-mono">04:12:55</div>
              <button className="mt-6 bg-white text-[#002147] px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all">
                Add to Calendar
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDashboard;
