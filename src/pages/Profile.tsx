import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, User, Shield, Palette, Bell, Moon, ChevronRight, LogOut } from 'lucide-react';
import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';

const mockUser = {
  name: '林小雨',
  bio: '记录每一个值得珍藏的瞬间',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
  stats: {
    diaries: 28,
    photos: 156,
    countdowns: 8
  }
};

export function Profile() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  const menuItems = [
    { icon: Settings, label: '个人资料设置', color: 'violet' },
    { icon: Shield, label: '安全与隐私', color: 'blue' },
    { icon: Palette, label: '主题设置', color: 'pink' },
    { icon: Bell, label: '通知管理', color: 'orange' },
    { icon: Moon, label: '深色模式', color: 'gray', toggle: true }
  ];

  const colorMap = {
    violet: 'bg-violet-100 text-violet-600',
    blue: 'bg-blue-100 text-blue-600',
    pink: 'bg-pink-100 text-pink-600',
    orange: 'bg-orange-100 text-orange-600',
    gray: 'bg-gray-100 text-gray-600'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">个人中心</h1>
          <div className="p-2 bg-violet-50 rounded-2xl">
            <Settings size={24} className="text-violet-500" />
          </div>
        </div>

        <Card className="p-8 text-center mb-6">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-violet-100">
            <img
              src={mockUser.avatar}
              alt={mockUser.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {mockUser.name}
          </h2>
          <p className="text-gray-500">{mockUser.bio}</p>

          <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-gray-100">
            <div>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {mockUser.stats.diaries}
              </div>
              <p className="text-gray-500 text-sm">日记</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {mockUser.stats.photos}
              </div>
              <p className="text-gray-500 text-sm">照片</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {mockUser.stats.countdowns}
              </div>
              <p className="text-gray-500 text-sm">倒计时</p>
            </div>
          </div>
        </Card>

        <Card className="p-2 mb-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const color = colorMap[item.color as keyof typeof colorMap] || colorMap.violet;

            return (
              <button
                key={index}
                className={
                  'w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors ' +
                  (index > 0 ? 'border-t border-gray-100' : '')
                }
                onClick={() => {
                  if (item.toggle) {
                    setIsDarkMode(!isDarkMode);
                  }
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={'w-10 h-10 rounded-xl flex items-center justify-center ' + color}>
                    <Icon size={20} />
                  </div>
                  <span className="text-gray-700 font-medium">
                    {item.label}
                  </span>
                </div>
                {item.toggle ? (
                  <div
                    className={
                      'w-12 h-7 rounded-full transition-colors ' +
                      (isDarkMode ? 'bg-violet-500' : 'bg-gray-300')
                    }
                  >
                    <div
                      className={
                        'w-5 h-5 bg-white rounded-full transition-transform ' +
                        (isDarkMode ? 'translate-x-6' : 'translate-x-1')
                      }
                    />
                  </div>
                ) : (
                  <ChevronRight size={20} className="text-gray-400" />
                )}
              </button>
            );
          })}
        </Card>

        <button
          onClick={() => navigate('/login')}
          className="w-full flex items-center justify-center gap-3 p-4 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">退出登录</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
