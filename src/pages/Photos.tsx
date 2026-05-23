import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Share, BookOpen, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { BottomNav, FloatingAddButton } from '../components/BottomNav';
import { Button } from '../components/Button';

const mockPhotos = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    title: '路易斯湖',
    date: '2024年10月24日',
    tag: '旅行'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    title: '山间日落',
    date: '2024年10月20日',
    tag: '风景'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
    title: '窗边咖啡',
    date: '2024年10月18日',
    tag: '日常'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=400&fit=crop',
    title: '书角小憩',
    date: '2024年10月15日',
    tag: '阅读'
  }
];

export function Photos() {
  const navigate = useNavigate();
  const [selectedPhoto, setSelectedPhoto] = useState(mockPhotos[0]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">我的照片</h1>
          <button className="text-violet-500">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>

        <div className="relative">
          <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mb-6">
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={() => setSelectedPhoto(mockPhotos[0])}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md"
          >
            <X size={20} className="text-gray-600" />
          </button>

          <Card className="p-6 -mt-4 relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {selectedPhoto.title}
                </h2>
                <p className="text-gray-500">{selectedPhoto.date}</p>
              </div>
              <span className="bg-violet-100 text-violet-600 px-4 py-2 rounded-full text-sm font-medium">
                {selectedPhoto.tag}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <button className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <Share size={24} className="text-gray-600" />
                <span className="text-sm text-gray-600 font-medium">分享</span>
              </button>
              <button
                onClick={() => navigate('/write-diary')}
                className="flex flex-col items-center gap-2 p-4 bg-violet-50 rounded-2xl hover:bg-violet-100 transition-colors"
              >
                <BookOpen size={24} className="text-violet-500" />
                <span className="text-sm text-violet-600 font-medium">日记</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors">
                <Trash2 size={24} className="text-red-500" />
                <span className="text-sm text-red-600 font-medium">删除</span>
              </button>
            </div>

            <Button variant="primary" size="lg">
              写下此刻心绪
            </Button>
          </Card>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-6">
          {mockPhotos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={'aspect-square rounded-xl overflow-hidden border-3 ' +
                (selectedPhoto.id === photo.id
                  ? 'border-violet-400'
                  : 'border-transparent')}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
