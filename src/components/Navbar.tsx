import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 shadow-lg shadow-indigo-500/20 py-4 px-6 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">VeriChain</span>
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-indigo-200 hover:text-cyan-300 font-medium transition-colors duration-200">Login</button>
        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-400/60 transition-all duration-300 transform hover:-translate-y-0.5">Register</button>
      </div>
    </nav>
  );
};

export default Navbar;