
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import CourseDetail from './components/CourseDetail';
import LecturePlayer from './components/LecturePlayer';
import LiveClasses from './components/LiveClasses';
import StudentDashboard from './components/StudentDashboard';
import { COURSES, PLANS } from './constants';
import { Course, User } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [user, setUser] = useState<User>({
    name: '',
    email: '',
    role: 'student',
    isLoggedIn: false
  });
  const [modal, setModal] = useState<{ show: boolean, type: string, message: string }>({
    show: false,
    type: 'success',
    message: ''
  });

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const showModal = (message: string, type: string = 'success') => {
    setModal({ show: true, type, message });
    setTimeout(() => setModal(prev => ({ ...prev, show: false })), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ name: 'Alex Johnson', email: 'alex@example.co.uk', role: 'student', isLoggedIn: true });
    showModal('✅ Login successful. Redirecting to dashboard...');
    setTimeout(() => setActivePage('dashboard'), 1500);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    showModal('✅ Account created successfully! Please login.');
    setTimeout(() => setActivePage('login'), 1500);
  };

  const handleEnroll = (course: Course) => {
    if (!user.isLoggedIn) {
      setActivePage('login');
      return;
    }
    setActivePage('checkout');
    setSelectedCourse(course);
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    showModal('✅ Payment Successful — Your course access is now unlocked.');
    setTimeout(() => setActivePage('dashboard'), 2000);
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return <Home 
          onExplore={() => setActivePage('courses')} 
          onJoinLive={() => setActivePage('live')} 
          onBookTrial={() => showModal('Trial booked! We will email you details.')} 
        />;
      
      case 'courses':
        return (
          <div className="max-w-7xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-[#002147] mb-4">Course Catalogue</h1>
            <p className="text-gray-500 mb-12">Select from our range of specialist-led modules.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {COURSES.map(course => (
                <div 
                  key={course.id} 
                  className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 cursor-pointer group flex flex-col"
                  onClick={() => { setSelectedCourse(course); setActivePage('course-detail'); }}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img src={course.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-10 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#002147] mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-500 mb-6">{course.mentor}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="text-2xl font-extrabold text-[#002147]">£{course.price}</div>
                      <div className="text-xs font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full uppercase">Details</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'course-detail':
        return selectedCourse ? (
          <CourseDetail 
            course={selectedCourse} 
            onEnroll={handleEnroll} 
            onWatch={() => setActivePage('player')}
          />
        ) : null;

      case 'player':
        return selectedCourse ? (
          <LecturePlayer course={selectedCourse} onBack={() => setActivePage('course-detail')} />
        ) : null;

      case 'live':
        return <LiveClasses onJoin={() => showModal('✅ You have joined the waiting room successfully!')} />;

      case 'pricing':
        return (
          <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <h1 className="text-4xl font-bold text-[#002147] mb-4">Invest in Your Career</h1>
            <p className="text-gray-500 mb-16 max-w-2xl mx-auto">Choose a plan that fits your learning pace and professional goals.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PLANS.map((plan, i) => (
                <div key={i} className={`p-10 rounded-[40px] border border-gray-100 flex flex-col ${i === 1 ? 'bg-white shadow-2xl scale-105 relative border-blue-100' : 'bg-gray-50'}`}>
                  {i === 1 && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Most Popular</div>}
                  <h3 className="text-2xl font-bold text-[#002147] mb-2">{plan.name}</h3>
                  <div className="text-5xl font-extrabold text-[#002147] mb-8">£{plan.price}<span className="text-sm font-normal text-gray-400">/mo</span></div>
                  <ul className="text-left space-y-4 mb-10 flex-grow">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex gap-3 text-sm text-gray-600">
                        <span className="text-blue-600">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => setActivePage('checkout')}
                    className={`w-full py-4 rounded-2xl font-bold transition-all ${i === 1 ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl' : 'bg-white border-2 border-[#002147] text-[#002147] hover:bg-gray-50'}`}
                  >
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checkout':
        return (
          <div className="max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-3xl font-bold text-[#002147] mb-12">Secure Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-400 uppercase text-xs tracking-widest">Billing Information</h3>
                  <input type="text" placeholder="Full Name" required className="w-full p-4 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100" />
                  <input type="email" placeholder="Email Address" required className="w-full p-4 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100" />
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-400 uppercase text-xs tracking-widest">Payment Method</h3>
                  <div className="relative">
                    <input type="text" placeholder="Card Number" required className="w-full p-4 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" required className="p-4 bg-white border border-gray-200 rounded-xl outline-none" />
                    <input type="text" placeholder="CVV" required className="p-4 bg-white border border-gray-200 rounded-xl outline-none" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-2xl transition-all">
                  Complete Purchase
                </button>
              </form>
              <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-200 h-fit">
                <h3 className="font-bold text-[#002147] mb-6">Order Summary</h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500">Plan / Course</span>
                  <span className="font-bold text-sm text-[#002147]">{selectedCourse?.title || 'Professional Plan'}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-extrabold">£{selectedCourse?.price || '99.00'}</span>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs text-gray-400">
                  <span className="text-green-500">🔒</span> Your payment is secured via UK standards.
                </div>
              </div>
            </div>
          </div>
        );

      case 'login':
        return (
          <div className="max-w-md mx-auto px-4 py-24">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100">
              <h1 className="text-3xl font-bold text-[#002147] mb-2 text-center">Login</h1>
              <p className="text-gray-400 text-center mb-10 text-sm">Access your learning portal</p>
              <form onSubmit={handleLogin} className="space-y-6">
                <input type="email" placeholder="Email" required className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-100" />
                <input type="password" placeholder="Password" required className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-100" />
                <button type="submit" className="w-full bg-[#002147] text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-900 transition-all">
                  Continue
                </button>
              </form>
              <div className="mt-8 text-center text-sm">
                <span className="text-gray-400">New to DentEd? </span>
                <button onClick={() => setActivePage('register')} className="text-blue-600 font-bold hover:underline">Join Now</button>
              </div>
            </div>
          </div>
        );

      case 'register':
        return (
          <div className="max-w-md mx-auto px-4 py-24">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100">
              <h1 className="text-3xl font-bold text-[#002147] mb-2 text-center">Register</h1>
              <p className="text-gray-400 text-center mb-10 text-sm">Start your clinical journey today</p>
              <form onSubmit={handleRegister} className="space-y-4">
                <input type="text" placeholder="Full Name" required className="w-full p-4 bg-gray-50 rounded-2xl border-none" />
                <input type="email" placeholder="Email" required className="w-full p-4 bg-gray-50 rounded-2xl border-none" />
                <input type="tel" placeholder="Phone Number" required className="w-full p-4 bg-gray-50 rounded-2xl border-none" />
                <input type="password" placeholder="Create Password" required className="w-full p-4 bg-gray-50 rounded-2xl border-none" />
                <button type="submit" className="w-full bg-[#002147] text-white py-4 rounded-2xl font-bold mt-4 shadow-lg hover:bg-blue-900 transition-all">
                  Create Account
                </button>
              </form>
            </div>
          </div>
        );

      case 'dashboard':
        return (
          <StudentDashboard 
            user={user} 
            onLogout={() => { showModal('✅ Logged out successfully'); setUser({ ...user, isLoggedIn: false }); setActivePage('home'); }} 
            onContinue={() => setActivePage('player')}
          />
        );

      default:
        return <Home onExplore={() => setActivePage('courses')} onJoinLive={() => setActivePage('live')} onBookTrial={() => {}} />;
    }
  };

  return (
    <div className="relative">
      {/* Dynamic Render based on activePage */}
      {activePage !== 'player' ? (
        <Layout 
          activePage={activePage} 
          setActivePage={setActivePage} 
          user={user} 
          onLogout={() => { setUser({ ...user, isLoggedIn: false }); setActivePage('home'); }}
        >
          {renderContent()}
        </Layout>
      ) : (
        renderContent()
      )}

      {/* Global Success/Error Modal */}
      {modal.show && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] animate-bounce">
          <div className="bg-white border border-gray-100 shadow-2xl rounded-full px-8 py-4 text-[#002147] font-bold text-sm whitespace-nowrap">
            {modal.message}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
