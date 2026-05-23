import { useNavigate } from 'react-router-dom';
import { Clock, ChevronRight, Heart } from 'lucide-react';
import { Card } from '../components/Card';
import { BottomNav, FloatingAddButton } from '../components/BottomNav';

const mockUser = {
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop'
};

const mockDiaries = [
  {
    id: '1',
    title: '今日感悟',
    content: '今日醒来，耳畔传来窗外轻柔的雨声。这让我懂得，流云亦有放下之时。我就这样度过了整个清晨。',
    time: '10:30 AM'
  }
];

const mockPhotos = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=400&fit=crop'
  }
];

export function Home() {
  const navigate = useNavigate();

  const getWeekday = () => {
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    return '星期' + days[new Date().getDay()];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">
            您好，今日是{getWeekday()}
          </h1>
          <img
            src={mockUser.avatar}
            alt="User"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        {mockDiaries.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              今日日记
            </h2>
            <Card className="p-6">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm font-medium">
                  {mockDiaries[0].title}
                </span>
                <span className="text-gray-500 text-sm">
                  {mockDiaries[0].time}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                细雨绵绵
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {mockDiaries[0].content}
              </p>
              <button
                onClick={() => navigate('/write-diary')}
                className="flex items-center gap-2 mt-5 text-violet-500 font-medium"
              >
                <span>续写</span>
                <Clock size={18} />
                <ChevronRight size={18} />
              </button>
            </Card>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Next Milestone
          </h2>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Heart size={24} className="text-green-500" fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Anniversary Trip
                  </h3>
                  <p className="text-gray-500 text-sm">
                    In Paris, France
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-violet-400">
                  12
                </span>
                <p className="text-gray-500 text-xs">DAYS LEFT</p>
              </div>
            </div>
          </Card>
        </div>

        {mockPhotos.length > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                下一里程
              </h2>
              <button
                onClick={() => navigate('/photos')}
                className="text-violet-500 text-sm font-medium"
              >
                浏览相册
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {mockPhotos.slice(0, 4).map((photo) => (
                <div
                  key={photo.id}
                  className="aspect-square rounded-2xl overflow-hidden"
                >
                  <img
                    src={photo.url}
                    alt="Photo"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <FloatingAddButton onClick={() => navigate('/write-diary')} />
      <BottomNav />
    </div>
  );
}
