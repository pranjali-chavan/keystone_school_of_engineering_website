import React from 'react';
import { FACULTY } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <header className="bg-gradient-to-r from-indigo-700 to-sky-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold">About Keystone</h1>
          <p className="text-xl mt-2 text-indigo-200">A Legacy of Engineering Excellence</p>
        </div>
      </header>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our History</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 1985, Keystone College of Engineering was established with a vision to create a hub of technical innovation and learning. Starting with just two departments, we have grown into a leading institution with six specialized engineering programs, a diverse student body, and a reputation for producing industry-ready graduates.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our journey has been marked by a commitment to rigorous academics, hands-on research, and fostering a culture of curiosity and collaboration.
            </p>
          </div>
          <div>
            <img src="https://keystone.ac.in/img/website_slider_keystone1.jpg" alt="College Archives" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <div className="grid md:grid-cols-2 gap-12">
              <div className="p-8 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed">
                  To provide a transformative education that equips students with the knowledge, skills, and ethical framework to solve complex engineering challenges and contribute positively to society.
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed">
                  To be a globally recognized leader in engineering education and research, renowned for our innovative programs, impactful discoveries, and the exceptional quality of our graduates.
                </p>
              </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Meet Our Esteemed Faculty</h2>
            <p className="text-lg text-gray-600 mt-2">Mentors, Researchers, and Innovators.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACULTY.map((faculty) => (
              <div key={faculty.name} className="bg-white rounded-lg shadow-lg text-center p-8 transition-transform transform hover:-translate-y-2">
                <img src={faculty.imageUrl} alt={faculty.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-teal-200 object-cover" />
                <h3 className="text-xl font-bold text-gray-900">{faculty.name}</h3>
                <p className="text-teal-600 font-semibold mb-2">{faculty.title}</p>
                <p className="text-gray-600 text-sm">{faculty.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;