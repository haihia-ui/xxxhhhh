import { create } from 'zustand';

const mockUser = {
  id: '1',
  name: 'Avery Chen',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
  bio: 'Saving moments, one heartbeat at a time. ✨ Collecting serenity and calm.'
};

const mockDiaries = [
  {
    id: '1',
    title: '今日感悟',
    content: '今日醒来，耳畔传来窗外轻柔的雨声。这让我懂得，流云亦有放下之时。我就这样度过了整个清晨。',
    date: new Date().toISOString().split('T')[0],
    time: '10:30 AM'
  }
];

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

const mockCountdowns = [
  {
    id: '1',
    title: '我们的五周年纪念日',
    date: '2024年10月24日',
    icon: 'heart',
    color: 'pink'
  },
  {
    id: '2',
    title: '京都春日之旅',
    date: '2025年4月12日',
    icon: 'plane',
    color: 'blue'
  },
  {
    id: '3',
    title: '毕业典礼',
    date: '2025年6月15日',
    icon: 'graduation',
    color: 'violet'
  }
];

export const useStore = create((set) => ({
  user: mockUser,
  diaries: mockDiaries,
  photos: mockPhotos,
  countdowns: mockCountdowns,
  isLoggedIn: false,

  setUser: (user) => set({ user }),

  addDiary: (diary) => set((state) => ({ diaries: [...state.diaries, diary] })),

  addPhoto: (photo) => set((state) => ({ photos: [...state.photos, photo] })),

  deletePhoto: (id) => set((state) => ({
    photos: state.photos.filter((p) => p.id !== id)
  })),

  addCountdown: (countdown) => set((state) => ({
    countdowns: [...state.countdowns, countdown]
  })),

  deleteCountdown: (id) => set((state) => ({
    countdowns: state.countdowns.filter((c) => c.id !== id)
  })),

  login: () => set({ isLoggedIn: true }),

  logout: () => set({ isLoggedIn: false })
}));
