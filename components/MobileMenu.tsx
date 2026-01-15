import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Bell, MessageCircle, PlusCircle } from 'lucide-react';

const MobileMenu: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-slate-700 z-50 px-6 py-3 flex justify-between items-center safe-area-bottom">
      <NavLink to="/feed" className={({isActive}) => isActive ? 'text-primary' : 'text-slate-400'}>
        <Home className="w-6 h-6" />
      </NavLink>
      <NavLink to="/communities" className={({isActive}) => isActive ? 'text-pink-500' : 'text-slate-400'}>
        <Users className="w-6 h-6" />
      </NavLink>
      
      <NavLink to="/studio" className="text-white -mt-6">
        <div className="bg-gradient-to-r from-primary to-secondary p-3 rounded-full shadow-lg shadow-primary/30">
          <PlusCircle className="w-8 h-8" />
        </div>
      </NavLink>

      <NavLink to="/notifications" className={({isActive}) => `relative ${isActive ? 'text-yellow-400' : 'text-slate-400'}`}>
        <Bell className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
      </NavLink>
      <NavLink to="/chat" className={({isActive}) => isActive ? 'text-green-400' : 'text-slate-400'}>
        <MessageCircle className="w-6 h-6" />
      </NavLink>
    </div>
  );
};

export default MobileMenu;