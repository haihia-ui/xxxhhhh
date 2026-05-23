
export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
}

export interface Diary {
  id: string;
  title: string;
  content: string;
  date: string;
  time?: string;
  image?: string;
}

export interface Photo {
  id: string;
  url: string;
  title: string;
  date: string;
  tag: string;
}

export interface Countdown {
  id: string;
  title: string;
  date: string;
  icon: string;
  color: string;
}

