
## 1. Architecture Design
```mermaid
graph TD
    A[用户界面层] --> B[组件层]
    B --> C[页面层]
    C --> D[路由层]
    D --> E[状态管理层]
    E --> F[本地存储]
```

## 2. Technology Description
- 前端: React@18 + TypeScript + Tailwind CSS v3 + shadcn/ui
- 构建工具: Vite
- 状态管理: Zustand
- 路由: React Router v6
- 初始化工具: vite-init

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| /login | 登录页面 |
| /home | 首页/仪表盘 |
| /photos | 我的照片页 |
| /write-diary | 写日记页 |
| /countdown | 倒计时页 |
| /profile | 个人资料页 |

## 4. Data Model

### 4.1 Type Definitions
```typescript
interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
}

interface Diary {
  id: string;
  title: string;
  content: string;
  date: string;
  image?: string;
}

interface Photo {
  id: string;
  url: string;
  title: string;
  date: string;
  tag: string;
}

interface Countdown {
  id: string;
  title: string;
  date: string;
  icon: string;
  color: string;
}
```

## 5. Project Structure
```
├── src/
│   ├── components/         # 可复用组件
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── BottomNav.tsx
│   ├── pages/             # 页面组件
│   │   ├── Login.tsx
│   │   ├── Home.tsx
│   │   ├── Photos.tsx
│   │   ├── WriteDiary.tsx
│   │   ├── Countdown.tsx
│   │   └── Profile.tsx
│   ├── hooks/             # 自定义 hooks
│   ├── store/             # Zustand 状态管理
│   ├── types/             # TypeScript 类型定义
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 6. Component Reuse Strategy
- **BottomNav**: 底部导航栏，在所有主页面复用
- **Button**: 自定义按钮组件，支持渐变、圆角等样式
- **Card**: 基础卡片组件，用于内容展示
- **Input**: 表单输入组件
- **Modal**: 弹窗组件

