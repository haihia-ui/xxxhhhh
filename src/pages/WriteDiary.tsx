import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, X, Bold, Italic, List, ListOrdered, Type } from 'lucide-react';
import { Button } from '../components/Button';

export function WriteDiary() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop'
  );

  const handleSave = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <button className="p-2 text-gray-700">
            <ImageIcon size={24} />
          </button>
        </div>

        <div className="space-y-6">
          <input
            type="text"
            placeholder="你的故事标题……"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-2xl font-bold text-gray-800 placeholder:text-gray-300 border-none focus:outline-none bg-transparent"
          />

          <textarea
            placeholder="今日过得如何？记下珍贵瞬间吧……"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[200px] text-gray-600 placeholder:text-gray-300 border-none focus:outline-none resize-none bg-transparent text-lg leading-relaxed"
          />

          {selectedImage && (
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={selectedImage}
                  alt="附件"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={() => setSelectedImage('')}
                className="absolute -top-3 -right-3 w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
              <p className="text-gray-500 text-sm mt-2">
                附件：晨间感悟
              </p>
            </div>
          )}

          <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-3">
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors">
                <Bold size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors">
                <Italic size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors">
                <List size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors">
                <ListOrdered size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors">
                <Type size={20} />
              </button>
            </div>
            <span className="text-xs text-gray-400">已保存</span>
          </div>

          <Button size="lg" onClick={handleSave}>
            保存日记
          </Button>
        </div>
      </div>
    </div>
  );
}
