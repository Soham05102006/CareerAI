import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { AuthContext } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex min-h-screen bg-[#fafafa]">
      <Sidebar user={user} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen relative overflow-hidden">
        {/* Subtle background glow effects for the light theme area */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></div>
        
        <Header user={user} />
        <main className="flex-1 px-8 pb-8 max-w-7xl mx-auto w-full relative z-10 overflow-y-auto">
          {children}
        </main>
        
        <footer className="py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CareerAI. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Layout;
