
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Restorative Dentistry Masterclass',
    mentor: 'Dr. Alistair Graham',
    rating: 4.9,
    reviews: 124,
    duration: '24 Hours',
    price: 499,
    image: 'https://picsum.photos/seed/dent1/800/600',
    description: 'Comprehensive guide to modern restorative techniques using the latest UK guidelines.',
    chapters: [
      {
        id: 'c1',
        title: 'Introduction to Adhesion',
        lessons: [
          { id: 'l1', title: 'Principles of Enamel Bonding', duration: '45m', isLocked: false },
          { id: 'l2', title: 'Dentine Bonding Agents', duration: '60m', isLocked: false }
        ]
      },
      {
        id: 'c2',
        title: 'Composite Mastery',
        lessons: [
          { id: 'l3', title: 'Anterior Layering Techniques', duration: '90m', isLocked: true },
          { id: 'l4', title: 'Posterior Bulk Fill Systems', duration: '50m', isLocked: true }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Clinical Periodontology for General Practitioners',
    mentor: 'Dr. Sarah Jenkins',
    rating: 4.8,
    reviews: 89,
    duration: '18 Hours',
    price: 350,
    image: 'https://picsum.photos/seed/dent2/800/600',
    description: 'Master the management of periodontal disease in a primary care setting.',
    chapters: []
  },
  {
    id: '3',
    title: 'Endodontics: From Basics to Rotary Systems',
    mentor: 'Dr. James Wood',
    rating: 5.0,
    reviews: 215,
    duration: '30 Hours',
    price: 550,
    image: 'https://picsum.photos/seed/dent3/800/600',
    description: 'A step-by-step approach to predictable endodontic outcomes.',
    chapters: []
  }
];

export const PLANS = [
  { name: 'Starter', price: 49, features: ['10+ Recorded Courses', 'Course Notes PDF', 'Monthly MCQ Access', 'Community Forum'] },
  { name: 'Pro', price: 99, features: ['All Recorded Courses', 'Live Weekly Q&A', 'Advanced MCQ Bank', 'Course Completion Certificates', 'Priority Support'] },
  { name: 'Elite', price: 199, features: ['Everything in Pro', '1-on-1 Mentor Session', 'Hands-on Workshop Discounts', 'Exam Prep Material', 'Unlimited Access'] }
];
