import React from "react";
import { COURSES } from '../constants';
import { Course } from '../types';

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
    <div className="relative">
      <img src={course.imageUrl} alt={course.name} className="w-full h-56 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-opacity duration-300"></div>
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{course.name}</h3>
      <p className="text-gray-600 flex-grow mb-4">{course.description}</p>
      <div className="mt-auto pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-500">Department Head: <span className="font-semibold text-gray-700">{course.head}</span></p>
      </div>
    </div>
  </div>
);

const AcademicsPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <header className="bg-gradient-to-r from-indigo-700 to-sky-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold">Academic Programs</h1>
          <p className="text-xl mt-2 text-indigo-200">Explore our comprehensive engineering disciplines.</p>
        </div>
      </header>

      <section className="py-16 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <CourseCard key={course.name} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademicsPage;