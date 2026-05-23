import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Image, Calendar, User, Plus } from 'lucide-react';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/home', icon: Home, label: '首页' },
    { path: '/photos', icon: Image, label: '照片' },
    { path: '/countdown', icon: Calendar, label: '倒计时' },
    { path: '/profile', icon: User, label: '我的' }
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 z-50">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={'flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ' +
                (isActive(item.path) ? 'text-violet-500' : 'text-gray-400')}
            >
              <item.icon size={24} strokeWidth={1.5} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className="h-20" />
    </>
  );
}

export function FloatingAddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-violet-400 to-violet-600 rounded-full shadow-lg shadow-violet-200 flex items-center justify-center text-white hover:scale-105 transition-transform z-40"
    >
      <Plus size={28} strokeWidth={2} />
    </button>
  );
}
