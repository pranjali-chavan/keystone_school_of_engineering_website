
export type Page = 'Home' | 'About' | 'Academics' | 'Admissions' | 'Contact';

export interface NavLink {
  name: Page;
  href: string;
}

export interface Course {
  name: string;
  description: string;
  imageUrl: string;
  head: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  imageUrl: string;
}

export interface Faculty {
    name: string;
    title: string;
    imageUrl: string;
    bio: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}
