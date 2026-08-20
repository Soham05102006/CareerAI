import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  Video, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  Bookmark, 
  Settings,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ user }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Resume Analyzer', path: '#', icon: FileText },
    { name: 'Job Matcher', path: '#', icon: Target },
    { name: 'AI Interview', path: '#', icon: Video },
    { name: 'Applications', path: '#', icon: Briefcase },
    { name: 'Calendar', path: '#', icon: Calendar },
    { name: 'Messages', path: '#', icon: MessageSquare, badge: 3 },
    { name: 'Saved Jobs', path: '#', icon: Bookmark },
    { name: 'Settings', path: '#', icon: Settings },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-[#0a0d14] border-r border-white/5 flex flex-col z-20">
      {/* Logo */}
      <div className="h-20 flex items-center px-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary-light" />
          <span className="text-xl font-semibold tracking-tight text-white">Career<span className="text-primary-light">AI</span></span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                  isActive && item.name === 'Dashboard' 
                    ? 'bg-primary/10 text-primary-light' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-primary-dark text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Go Pro Card */}
      <div className="p-4">
        <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Sparkles className="w-16 h-16" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-primary-light" />
            <h4 className="text-white font-semibold">Go Pro</h4>
          </div>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
            Unlock advanced AI insights, personalized roadmap and more.
          </p>
          <button className="w-full bg-gradient-to-r from-primary to-primary-light text-white text-sm font-medium py-2.5 rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-xl cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-medium shadow-inner overflow-hidden">
              {user?.profileImage ? (
                <img src={user.profileImage} alt={user.fullName} className="w-full h-full object-cover" />
              ) : (
                user?.fullName?.charAt(0) || 'U'
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white line-clamp-1">{user?.fullName || 'User'}</span>
              <span className="text-xs text-gray-400 capitalize">{user?.role?.replace('_', ' ') || 'Job Seeker'}</span>
            </div>
          </div>
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
