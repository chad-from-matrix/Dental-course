
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
  user: any;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, setActivePage, user, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => setActivePage('home')}
            >
              <div className="w-10 h-10 bg-[#002147] rounded-lg flex items-center justify-center text-white font-bold text-xl mr-3 group-hover:scale-105 transition-transform">
                D
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#002147]">
                DentEd <span className="text-blue-600">UK</span>
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              {['home', 'courses', 'live', 'pricing'].map((page) => (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className={`capitalize text-sm font-semibold transition-colors ${
                    activePage === page ? 'text-blue-600' : 'text-gray-600 hover:text-[#002147]'
                  }`}
                >
                  {page === 'home' ? 'Home' : page === 'live' ? 'Live Classes' : page}
                </button>
              ))}
              
              {user.isLoggedIn ? (
                <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
                  <button 
                    onClick={() => setActivePage('dashboard')}
                    className="text-sm font-semibold text-[#002147] hover:underline"
                  >
                    My Learning
                  </button>
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold uppercase border border-blue-200">
                    {user.name[0]}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setActivePage('login')}
                    className="text-sm font-semibold text-gray-600 hover:text-[#002147]"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => setActivePage('register')}
                    className="bg-[#002147] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-900 transition-all shadow-md"
                  >
                    Join Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#002147] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-[#002147] font-bold text-lg mr-2">
                  D
                </div>
                <span className="text-xl font-bold">DentEd UK</span>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Elevating UK dentistry through world-class online education. Led by specialists, built for the next generation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Learning</h4>
              <ul className="space-y-4 text-sm text-blue-100">
                <li className="hover:text-white cursor-pointer transition-colors">Course Library</li>
                <li className="hover:text-white cursor-pointer transition-colors">Live Schedule</li>
                <li className="hover:text-white cursor-pointer transition-colors">Mentors</li>
                <li className="hover:text-white cursor-pointer transition-colors">MCQ Bank</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-blue-100">
                <li className="hover:text-white cursor-pointer transition-colors">Help Centre</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Connect</h4>
              <p className="text-sm text-blue-100 mb-4">Harley Street, London, W1G 9QD</p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 cursor-pointer">In</div>
                <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 cursor-pointer">Tw</div>
                <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 cursor-pointer">Ig</div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-blue-900 text-center text-sm text-blue-300">
            &copy; {new Date().getFullYear()} DentEd UK Ltd. All rights reserved. Registered in England & Wales.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
