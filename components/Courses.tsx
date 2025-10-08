
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../types';
import { coursesData } from '../data/coursesData';
import { getCourseProgress } from '../services/progressService';

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="w-full bg-gray-700 rounded-full h-2.5 my-2">
    <div
      className="bg-gradient-to-r from-[#00f0ff] to-[#ff00c1] h-2.5 rounded-full"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);


const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculatedProgress = getCourseProgress(course.id, course.curriculum.length);
    setProgress(calculatedProgress);
  }, [course.id, course.curriculum.length]);
  
  return (
  <Link to={`/course/${course.id}`} className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col group">
    <div className="relative">
      <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00f0ff] transition-colors">{course.title}</h3>
      <p className="text-gray-400 mb-4 flex-grow text-sm">{course.description}</p>
      <div className="text-xs text-gray-500 mb-4">
        <span>By {course.instructor.name}</span> &bull; <span>{course.duration}</span>
      </div>
      
      <div className="mt-auto">
        {progress > 0 && (
          <>
            <div className="flex justify-between items-center text-sm text-gray-300 mb-1">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <ProgressBar progress={progress} />
          </>
        )}
         <div className="text-right mt-4">
          <span className="text-2xl font-bold text-white">${course.price}</span>
        </div>
      </div>
    </div>
  </Link>
)};

const Courses: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Cybersecurity Course Library</h1>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Upskill and advance your career with our expert-led cybersecurity courses, available for individual purchase.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {coursesData.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
