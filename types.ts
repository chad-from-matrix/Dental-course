
export interface Course {
  id: string;
  title: string;
  mentor: string;
  rating: number;
  reviews: number;
  duration: string;
  price: number;
  image: string;
  description: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isLocked: boolean;
}

export interface User {
  name: string;
  email: string;
  role: 'student' | 'mentor';
  isLoggedIn: boolean;
}
