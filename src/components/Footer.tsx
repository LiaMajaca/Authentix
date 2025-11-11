import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 py-8 px-6 text-center text-cyan-200 text-sm mt-8 border-t border-cyan-500/30">
      <div className="flex items-center justify-center space-x-2 mb-2">
        <div className="w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
        <span className="font-semibold">© 2025 VeriChain — Trust Made Visible.</span>
        <div className="w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
      </div>
      <p className="text-slate-400 text-xs">Building trust through blockchain verification</p>
    </footer>
  );
};

export default Footer;