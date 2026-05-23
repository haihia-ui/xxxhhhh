import { useState } from 'react';
import { Calendar, Heart, Plane, GraduationCap, Plus, Pencil } from 'lucide-react';
import { Card } from '../components/Card';
import { BottomNav, FloatingAddButton } from '../components/BottomNav';

const mockCountdowns = [
  {
    id: '1',
    title: '我们的五周年纪念日',
    date: '2024年10月24日',
    icon: 'heart',
    color: 'pink',
    daysLeft: 42
  },
  {
    id: '2',
    title: '京都春日之旅',
    date: '2025年4月12日',
    icon: 'plane',
    color: 'blue',
    daysLeft: 212
  },
  {
    id: '3',
    title: '毕业典礼',
    date: '2025年6月15日',
    icon: 'graduation',
    color: 'violet',
    daysLeft: 276
  }
];

const iconMap = {
  heart: Heart,
  plane: Plane,
  graduation: GraduationCap
};

const colorMap = {
  heart: 'pink',
  plane: 'blue',
  graduation: 'violet'
};

export function Countdown() {
  const [countdowns, setCountdowns] = useState(mockCountdowns);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">倒计时</h1>
          <button className="text-violet-500">
            <Plus size={24} strokeWidth={2} />
          </button>
        </div>

        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              即将到来的时刻
            </h2>
            <p className="text-gray-500">满心期许的时光轨迹</p>
          </div>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            {countdowns.length}件事
          </span>
        </div>

        <div className="space-y-4">
          {countdowns.map((countdown) => {
            const Icon = iconMap[countdown.icon as keyof typeof iconMap] || Heart;
            const color = colorMap[countdown.color as keyof typeof colorMap] || 'violet';

            return (
              <Card key={countdown.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={'w-14 h-14 rounded-2xl flex items-center justify-center ' +
                        (color === 'pink'
                          ? 'bg-pink-100'
                          : color === 'blue'
                          ? 'bg-blue-100'
                          : 'bg-violet-100')}
                    >
                      <Icon
                        size={28}
                        className={
                          color === 'pink'
                            ? 'text-pink-500'
                            : color === 'blue'
                            ? 'text-blue-500'
                            : 'text-violet-500'
                        }
                        fill={color === 'pink' ? 'currentColor' : 'none'}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {countdown.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-500">
                        <Calendar size={16} />
                        <span className="text-sm">{countdown.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={'text-4xl font-bold ' +
                        (color === 'pink'
                          ? 'text-pink-300'
                          : color === 'blue'
                          ? 'text-blue-300'
                          : 'text-violet-300')}
                    >
                      {countdown.daysLeft}
                    </span>
                    <p className="text-gray-400 text-xs mt-1">天</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-6 mt-6 bg-gradient-to-br from-violet-50 to-transparent border-none">
          <div className="flex items-start gap-3">
            <Pencil size={24} className="text-violet-400 mt-1" />
            <div>
              <h4 className="text-violet-400 font-semibold mb-1">
                记忆小贴士
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                倒计时让你心期许，活在当下。抵达约定期后，别忘了写下日记留存点滴。
              </p>
            </div>
          </div>
        </Card>
      </div>

      <FloatingAddButton onClick={() => {}} />
      <BottomNav />
    </div>
  );
}
