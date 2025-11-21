
import { NavLink, Course, Testimonial, Faculty, FAQItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Academics', href: '#' },
  { name: 'Admissions', href: '#' },
  { name: 'Contact', href: '#' },
];

export const COURSES: Course[] = [
  {
    name: 'Computer Science & Engineering',
    description: 'Explore the frontiers of computing, from artificial intelligence to cybersecurity.',
    imageUrl: 'https://picsum.photos/seed/computers/600/400',
    head: 'Dr. Alan Turing'
  },
  {
    name: 'Mechanical Engineering',
    description: 'Design and build the machines of tomorrow, from robotics to renewable energy systems.',
    imageUrl: 'https://picsum.photos/seed/mechanical/600/400',
    head: 'Dr. James Watt'
  },
  {
    name: 'Electrical Engineering',
    description: 'Powering the future with cutting-edge electronics, communication, and power systems.',
    imageUrl: 'https://picsum.photos/seed/electrical/600/400',
    head: 'Dr. Nikola Tesla'
  },
  {
    name: 'Civil Engineering',
    description: 'Shape the world we live in by designing and constructing infrastructure.',
    imageUrl: 'https://picsum.photos/seed/civil/600/400',
    head: 'Dr. John Smeaton'
  },
  {
    name: 'Biotechnology Engineering',
    description: 'Innovate at the intersection of biology and technology to solve global challenges.',
    imageUrl: 'https://picsum.photos/seed/biotech/600/400',
    head: 'Dr. Rosalind Franklin'
  },
    {
    name: 'Aerospace Engineering',
    description: 'Reach for the stars by designing aircraft, spacecraft, and satellites.',
    imageUrl: 'https://picsum.photos/seed/aerospace/600/400',
    head: 'Dr. Robert Goddard'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Keystone College provided me with a world-class education and the practical skills to excel in my career. The faculty is incredibly supportive and the campus environment is inspiring.",
    author: 'Priya Sharma',
    title: 'Software Engineer, TechCorp',
    imageUrl: 'https://picsum.photos/seed/priya/100/100',
  },
  {
    quote: "The hands-on projects and research opportunities at Keystone were invaluable. I felt more than prepared to tackle real-world engineering challenges from day one.",
    author: 'David Chen',
    title: 'Mechanical Design Engineer, InnovateX',
    imageUrl: 'https://picsum.photos/seed/david/100/100',
  },
];

export const FACULTY: Faculty[] = [
     {
        name: 'Dr.Sandeep Kadam',
        title: 'Principal, Artificial Intelligence & Data Science',
        imageUrl: 'https://keystone.ac.in/aids_faculty/sandip.jpg',
        bio: '17 Years of Experience and Specialization in Software Engineering, Artificial Intelligence and Cyber Securityacle DBE, Red Hat Administrator, Data Analytics.'
    },
    {
        name: 'Prof.Sagar Rajebhosale',
        title: 'Professor & Head of Computer Science',
        imageUrl: 'https://keystone.ac.in/comp_faculty/sagar.jpg',
        bio: 'With 14 Years of Experience and expertise in Object Oriented Programming, Web Development, Java, Data structures, Cyber Security, Blockchain.'
    },
    {
        name: 'Dr.Dattatraya A. Jadhav',
        title: 'Associate Professor of Computer Science',
        imageUrl: 'https://keystone.ac.in/comp_faculty/datta.jpg',
        bio: 'With 16 Years of Experience and expertise Computer Networks, Cyber Security, Microprocessor.'
    },

    {
        name: 'Prof.Pankaj Karande',
        title: 'Professor of Mechanical Engineering',
        imageUrl: 'https://keystone.ac.in/mech_faculty/pankaj.jpg',
        bio: '14 Years of Experience and Specialization in Mechanical Design, Marketing, Composites, Vibration & Health Monitoring, Artificial Intelligence & Machine Learning.'
    },
    {
        name: 'Prof.Amrin Sheikh',
        title: 'Associate Professor, Artificial Intelligence & Data Science',
        imageUrl: 'https://keystone.ac.in/aids_faculty/amrin.jpg',
        bio: '14 Years of Experience and Specialization in Network Security, Oracle DBE, Red Hat Administrator, Data Analytics'
    },
    {
        name: 'Prof. Sharwari Kulkarni',
        title: 'Professor & Head of Electronics & Telecommunication Engineering',
        imageUrl: 'https://keystone.ac.in/entc_faculty/sharwari.jpg',
        bio: '8 Years of Experience and Expertise in VLSI with VHDL Programming, IOT, Computer Network, Network Security and Ethical wireless hacking with Kali Linux Red Hat Administrator, Data Analytics'
    }
];

export const FAQS: FAQItem[] = [
    {
        question: 'What is the application deadline?',
        answer: 'The application deadline for the Fall semester is July 31st. For the Spring semester, it is December 15th. We encourage you to apply early.'
    },
    {
        question: 'Are scholarships available for international students?',
        answer: 'Yes, Keystone College offers a variety of scholarships for both domestic and international students based on merit and financial need. Please visit our financial aid page for more details.'
    },
    {
        question: 'What are the minimum eligibility criteria?',
        answer: 'Applicants should have a high school diploma with a strong background in Math and Physics. A minimum GPA of 3.0 is typically required, along with standardized test scores (SAT/ACT).'
    },
    {
        question: 'Can I visit the campus?',
        answer: 'Absolutely! We offer guided campus tours on weekdays. You can book a tour through our website to experience our state-of-the-art facilities and vibrant campus life.'
    }
];
