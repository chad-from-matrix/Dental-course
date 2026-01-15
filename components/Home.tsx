
import React from 'react';
import { COURSES } from '../constants';

const Home: React.FC<{ onExplore: () => void; onJoinLive: () => void; onBookTrial: () => void }> = ({ onExplore, onJoinLive, onBookTrial }) => {
  return (
    <div className="overflow-hidden relative bg-white">
      {/* Hero Section - Restored to Clean Original Design */}
      <section className="relative min-h-[85vh] flex items-center bg-white hero-gradient pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
          <div className="space-y-10">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
                Premier Dental Academy · London
              </span>
              <h1 className="text-6xl md:text-7xl font-extrabold text-[#002147] leading-[1.05] tracking-tight mb-6">
                Excellence in <br />
                <span className="text-blue-600">Modern Clinical</span> <br />
                Education.
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-xl font-medium">
                Led by Harley Street specialists, we bridge the gap between academic theory and high-tier clinical practice for UK professionals.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={onExplore}
                className="px-10 py-5 bg-[#002147] text-white rounded-2xl font-bold shadow-xl hover:bg-blue-900 transition-all transform active:scale-95"
              >
                Explore Curriculum
              </button>
              <button 
                onClick={onJoinLive}
                className="px-10 py-5 bg-white border border-gray-200 text-[#002147] rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-md"
              >
                Join Live Studio
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Restored Hero Visual: Focused on professional clinical imagery */}
            <div className="relative rounded-[60px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-[500px] object-cover" 
                alt="Modern Dental Clinic" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Live Studio Section - Moved Below the Fold */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,33,71,0.05)] border border-gray-100 flex flex-col lg:flex-row items-center gap-12">
             <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="px-3 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-md animate-pulse">
                    Live Session
                  </div>
                  <span className="text-blue-600 font-bold text-sm">Starts in 14:02:45</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#002147] mb-6">Mastering Anterior Composite Layering</h2>
                <p className="text-gray-500 mb-8 leading-relaxed">Join Dr. Sarah Jenkins for a 2-hour deep dive into polychromatic layering techniques. Direct clinical broadcast from our London studio.</p>
                <button 
                  onClick={onJoinLive}
                  className="px-8 py-4 bg-[#002147] text-white rounded-xl font-bold text-sm hover:bg-blue-900 transition-all"
                >
                  Enter Live Studio Waiting Room
                </button>
             </div>
             <div className="lg:w-1/2 w-full">
                <div className="aspect-video bg-gray-100 rounded-[32px] overflow-hidden shadow-inner relative group cursor-pointer">
                  <img src="https://picsum.photos/seed/dental_live/800/600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Live Studio Preview" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-xl">
                       <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#002147] border-b-[8px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-20 bg-[#002147] text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Active Learners', value: '5,420+' },
            { label: 'Clinical Hours', value: '1,200+' },
            { label: 'Specialist Mentors', value: '45' },
            { label: 'Review Score', value: '4.9/5' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black mb-3 tracking-tighter text-blue-400">
                {stat.value}
              </div>
              <div className="text-[10px] text-blue-100 font-black uppercase tracking-[0.3em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black text-[#002147] mb-6 tracking-tight relative inline-block">
              A World-Class Ecosystem
              <div className="absolute -bottom-3 left-0 h-1.5 bg-blue-600 w-full rounded-full"></div>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">We provide the technical precision and mentorship required for career-defining transitions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Specialist Content', desc: 'Direct access to surgical techniques used by registered UK specialists in private practice.', icon: '🦷' },
              { title: 'Interactive Feedback', desc: 'Submit clinical photos and receive direct critique from our senior restorative mentors.', icon: '⚖️' },
              { title: 'Lifetime Library', desc: 'Never lose your notes. Access all updated clinical guidelines and videos for life.', icon: '📚' }
            ].map((feature, idx) => (
              <div key={idx} className="p-12 rounded-[48px] bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-10">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-bold text-[#002147] mb-5">{feature.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-5xl font-black text-[#002147] mb-4 tracking-tight">Clinical Curations.</h2>
              <p className="text-gray-500 text-lg">Deep-dive modules designed to be completed at your own professional pace.</p>
            </div>
            <button onClick={onExplore} className="px-8 py-4 border-2 border-[#002147] text-[#002147] font-bold rounded-2xl hover:bg-[#002147] hover:text-white transition-all duration-300 uppercase text-xs tracking-widest">
              View All Masterclasses
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {COURSES.map((course) => (
              <div 
                key={course.id} 
                className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-6 right-6 bg-white/95 px-5 py-2 rounded-2xl text-lg font-black text-[#002147] shadow-lg">
                    £{course.price}
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black text-[#002147] mb-4 line-clamp-1 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                  <div className="flex items-center gap-3 mb-8 text-sm text-gray-500 font-bold">
                    <img src={`https://i.pravatar.cc/100?u=${course.mentor}`} className="w-8 h-8 rounded-full" alt={course.mentor} />
                    <span>{course.mentor}</span>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-gray-50">
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-2 text-xl">★</span>
                      <span className="text-base font-black text-[#002147]">{course.rating}</span>
                      <span className="text-xs text-gray-400 ml-2 font-bold tracking-widest">({course.reviews} REVIEWS)</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-[#002147] rounded-[60px] p-16 md:p-24 text-white shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight tracking-tighter">Your clinical evolution <br /> starts here.</h2>
            <p className="text-blue-100 mb-14 text-lg max-w-2xl mx-auto font-medium">Join a community of thousands of British dental professionals committed to the highest tier of patient care.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button onClick={onExplore} className="px-12 py-6 bg-white text-[#002147] rounded-2xl font-black hover:scale-105 transition-all shadow-xl uppercase tracking-widest text-xs">
                Enroll Now
              </button>
              <button onClick={onBookTrial} className="px-12 py-6 border-2 border-white/20 text-white rounded-2xl font-black hover:bg-white hover:text-[#002147] transition-all uppercase tracking-widest text-xs">
                Request Trial
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
