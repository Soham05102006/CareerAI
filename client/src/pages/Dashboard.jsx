import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <span className="text-2xl font-semibold tracking-tight">Career<span className="text-primary-light">AI</span></span>
          </div>
          
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>

        <div className="glass-card rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, <span className="text-primary-light">{user?.fullName?.split(' ')[0]}</span>! 👋
          </h1>
          <p className="text-gray-400">
            You are logged in as a <span className="text-white font-medium capitalize">{user?.role?.replace('_', ' ')}</span>.
          </p>
          <div className="mt-6 inline-block bg-white/5 border border-white/10 rounded-lg p-4">
            <p className="text-sm text-gray-300">Email: <span className="text-white">{user?.email}</span></p>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-8 border-dashed border-2 border-white/10 flex items-center justify-center h-64 text-gray-500">
          Future {user?.role?.replace('_', ' ')} dashboard content goes here.
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
