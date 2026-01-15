
import React, { useState, useEffect } from 'react';

const LiveClasses: React.FC<{ onJoin: () => void }> = ({ onJoin }) => {
  const [timeLeft, setTimeLeft] = useState('14:23:05');
  const [messages, setMessages] = useState([
    { user: 'Dr. Sarah', msg: 'Excited for the crown prep session today!' },
    { user: 'James T.', msg: 'Will this be recorded for later?' },
    { user: 'Admin', msg: 'Yes James, recordings are available for Pro members within 24 hours.' }
  ]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Player area */}
          <div className="flex-grow">
            <div className="relative aspect-video bg-[#002147] rounded-3xl overflow-hidden shadow-2xl group">
               <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full animate-pulse mb-6 flex items-center justify-center font-bold text-xs uppercase tracking-widest">Live</div>
                  <h2 className="text-3xl font-bold mb-4">Upcoming: Masterclass in Rotary Endodontics</h2>
                  <p className="text-blue-200 mb-8 max-w-lg">Live Session starts in {timeLeft}. Join early to participate in the clinical Q&A.</p>
                  <button 
                    onClick={onJoin}
                    className="px-10 py-4 bg-white text-[#002147] rounded-2xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105"
                  >
                    Join Live Waiting Room
                  </button>
               </div>
               <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-[#002147] bg-gray-300"></div>)}
                  </div>
                  <span className="text-white text-sm font-bold">142 students waiting</span>
               </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-[#002147] mb-8">Weekly Schedule</h3>
              <div className="space-y-4">
                {[
                  { title: 'Anterior Composite Layering', time: 'Tomorrow, 18:00', status: 'Upcoming' },
                  { title: 'Digital Workflow in Implantology', time: 'Thu, 20:00', status: 'Limited Seats' },
                  { title: 'Effective Patient Communication', time: 'Fri, 14:00', status: 'New' }
                ].map((session, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl flex items-center justify-between border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex flex-col items-center justify-center">
                        <span className="text-blue-600 font-bold">2{i}</span>
                        <span className="text-[10px] font-bold text-blue-400 uppercase">Oct</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#002147]">{session.title}</h4>
                        <p className="text-sm text-gray-500">{session.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full uppercase">{session.status}</span>
                      <button className="bg-[#002147] text-white px-5 py-2 rounded-xl text-sm font-bold">Book Slot</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat area */}
          <div className="w-full lg:w-96 flex flex-col h-[600px] lg:h-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h4 className="font-bold text-[#002147]">Live Discussion</h4>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className="animate-slide-in">
                  <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">{m.user}</p>
                  <p className="text-sm bg-gray-50 p-3 rounded-2xl rounded-tl-none text-gray-700">{m.msg}</p>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type your message..." 
                  className="w-full p-4 pr-12 bg-gray-50 rounded-2xl text-sm border-none focus:ring-2 focus:ring-blue-100 outline-none"
                />
                <button className="absolute right-3 top-3 w-8 h-8 bg-blue-600 rounded-lg text-white flex items-center justify-center">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveClasses;
