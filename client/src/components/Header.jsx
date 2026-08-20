import React, { useContext } from 'react';
import { Search, Bell, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Header = ({ user }) => {
  const { logout } = useContext(AuthContext);

  return (
    <header className="h-24 px-8 flex items-center justify-between max-w-7xl mx-auto w-full">
      <div className="flex flex-col">
        <h1 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
          Good evening, {user?.fullName?.split(' ')[0]} <span className="text-2xl">👋</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Track your progress and level up your career journey.
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-80 pl-10 pr-12 py-2.5 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
            placeholder="Search jobs, companies, skills..."
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-gray-400 sm:text-xs border border-gray-200 rounded px-1.5 py-0.5 bg-gray-50">⌘K</span>
          </div>
        </div>

        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white"></span>
        </button>

        <button 
          onClick={logout}
          className="w-10 h-10 rounded-full border border-gray-200 overflow-hidden shadow-sm hover:ring-2 hover:ring-primary/20 transition-all flex items-center justify-center bg-gray-50 text-gray-400 group"
          title="Logout"
        >
          {user?.profileImage ? (
            <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
             <LogOut className="h-5 w-5 group-hover:text-red-500 transition-colors" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
