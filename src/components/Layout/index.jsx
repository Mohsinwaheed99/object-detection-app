import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Video, Home, Sparkles, Github, Menu, X } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    {
      path: '/',
      name: 'Home',
      icon: Home
    },
    {
      path: '/image-detection',
      name: 'Image Detection',
      icon: Camera
    },
    {
      path: '/webcam-detection',
      name: 'Webcam Detection',
      icon: Video
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <Link 
                to="/" 
                className="flex items-center gap-3 group"
              >
                <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl group-hover:from-purple-600 group-hover:to-pink-600 transition-all shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                    AI Vision Suite
                  </h1>
                  <p className="text-slate-400 text-xs -mt-1">
                    Powered by TensorFlow.js
                  </p>
                </div>
                <div className="sm:hidden">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                    AI Vision
                  </h1>
                </div>
              </Link>
            </div>

            <div className="hidden md:flex space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      relative flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group
                      ${isActive 
                        ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white border border-blue-500/30 shadow-lg' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50 border border-transparent hover:border-slate-600/50'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'
                    }`} />
                    <span>{item.name}</span>
                    
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
                    )}
                    
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity ${
                      isActive ? 'opacity-100' : ''
                    }`}></div>
                  </Link>
                );
              })}
            </div>

            <div className="flex md:hidden items-center space-x-4">
              <a
                href="https://github.com/Mohsinwaheed99/object-detection-app"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white rounded-lg transition-all border border-slate-600/50"
              >
                <Github className="w-5 h-5" />
              </a>
              
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white rounded-lg transition-all border border-slate-600/50"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-700/50">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300
                        ${isActive 
                          ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white border border-blue-500/30 shadow-lg' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50 border border-transparent hover:border-slate-600/50'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${
                        isActive ? 'text-cyan-400' : 'text-slate-500'
                      }`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-50"></div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="bg-slate-800/50 backdrop-blur-sm border-t border-slate-700/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-slate-400 text-sm">
                AI Vision Suite • Powered by TensorFlow.js & COCO-SSD
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <div className="text-slate-500 text-sm">
                Real-time object detection for images and webcam
              </div>
              
              <a
                href="https://github.com/Mohsinwaheed99/object-detection-app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white rounded-xl transition-all font-semibold border border-slate-600/50 hover:border-slate-500/50 backdrop-blur-sm group"
              >
                <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm">GitHub Repo</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;