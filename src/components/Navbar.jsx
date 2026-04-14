import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-green-700">KeenKeeper</h1>
        </div>
        
        <div className="flex space-x-6">
          <Link
            to="/"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isActive('/') 
                ? 'bg-green-100 text-green-700' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Home size={18} />
            <span className="font-medium">Home</span>
          </Link>
          
          <Link
            to="/timeline"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isActive('/timeline') 
                ? 'bg-green-100 text-green-700' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Calendar size={18} />
            <span className="font-medium">Timeline</span>
          </Link>
          
          <Link
            to="/stats"
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isActive('/stats') 
                ? 'bg-green-100 text-green-700' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BarChart3 size={18} />
            <span className="font-medium">Stats</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
