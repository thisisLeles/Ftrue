
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import { getProgressForCourse, toggleModuleCompletion } from '../services/progressService';
import { CheckIcon } from './icons/CheckIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="w-full bg-gray-700 rounded-full h-4 my-2 relative overflow-hidden">
    <div
      className="bg-gradient-to-r from-[#00f0ff] to-[#ff00c1] h-4 rounded-full transition-all duration-500 ease-out"
      style={{ width: `${progress}%` }}
    ></div>
    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white mix-blend-difference">
      {Math.round(progress)}% Complete
    </span>
  </div>
);


const AccordionItem: React.FC<{ module: any; isCompleted: boolean; onToggle: () => void; isOpen: boolean; onHeaderClick: () => void; }> = ({ module, isCompleted, onToggle, isOpen, onHeaderClick }) => {
  return (
    <div className="border-b border-gray-800">
      <div className="flex items-center p-4 bg-gray-900/50 hover:bg-gray-800/50 cursor-pointer" onClick={onHeaderClick}>
        <div className="flex items-center mr-4">
            <input
                type="checkbox"
                checked={isCompleted}
                onChange={(e) => {
                    e.stopPropagation();
                    onToggle();
                }}
                className="w-6 h-6 bg-gray-700 border-gray-600 rounded text-[#00f0ff] focus:ring-[#00f0ff] cursor-pointer"
            />
        </div>
        <h3 className="text-lg font-semibold text-white flex-grow">{module.title}</h3>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
          <ul className="p-6 bg-gray-900 list-disc list-inside space-y-2">
            {module.lessons.map((lesson: string, index: number) => (
              <li key={index} className="text-gray-400">{lesson}</li>
            ))}
          </ul>
      </div>
    </div>
  );
};


const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = coursesData.find(c => c.id === Number(courseId));
  
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [openModule, setOpenModule] = useState<string | null>(null);

  useEffect(() => {
    if (course) {
      const initialProgress = getProgressForCourse(course.id);
      setCompletedModules(initialProgress);
      setProgress((initialProgress.length / course.curriculum.length) * 100);
      // Automatically open the first module if none are open
      if (course.curriculum.length > 0) {
        setOpenModule(course.curriculum[0].id);
      }
    }
  }, [course]);

  if (!course) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold text-white">Course Not Found</h1>
        <p className="text-gray-400 mt-4">The course you are looking for does not exist.</p>
        <Link to="/courses" className="mt-8 inline-flex items-center text-[#00f0ff] hover:text-cyan-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Courses
        </Link>
      </div>
    );
  }

  const handleToggleModule = (moduleId: string) => {
    const newCompletedModules = toggleModuleCompletion(course.id, moduleId);
    setCompletedModules(newCompletedModules);
    setProgress((newCompletedModules.length / course.curriculum.length) * 100);
  };

  const handleAccordionClick = (moduleId: string) => {
    setOpenModule(openModule === moduleId ? null : moduleId);
  };

  return (
    <div className="pt-24 pb-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          <div className="lg:col-span-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{course.title}</h1>
            <p className="text-lg text-gray-300 mb-6">{course.longDescription}</p>
            <div className="flex items-center">
                <img src={course.instructor.image} alt={course.instructor.name} className="w-12 h-12 rounded-full mr-4 border-2 border-[#00f0ff]" />
                <div>
                    <p className="text-white font-semibold">Created by {course.instructor.name}</p>
                    <p className="text-sm text-gray-400">{course.duration}</p>
                </div>
            </div>
          </div>
          <div className="lg:col-span-1">
             <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 sticky top-24">
                <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover rounded-md mb-4" />
                <div className="text-center mb-4">
                    <span className="text-4xl font-bold text-white">${course.price}</span>
                </div>
                <button className="w-full py-3 px-6 rounded-lg font-semibold transition-colors bg-[#00f0ff] text-black hover:bg-opacity-90">
                    Buy Course
                </button>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Your Progress</h3>
                  <ProgressBar progress={progress} />
                </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg mb-8">
                    <h2 className="text-3xl font-bold text-white mb-4">What You'll Learn</h2>
                     <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.whatYoullLearn.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                        </li>
                        ))}
                    </ul>
                </div>

                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-4">Course Curriculum</h2>
                  <div className="border border-gray-800 rounded-lg overflow-hidden">
                    {course.curriculum.map(module => (
                      <AccordionItem
                        key={module.id}
                        module={module}
                        isCompleted={completedModules.includes(module.id)}
                        onToggle={() => handleToggleModule(module.id)}
                        isOpen={openModule === module.id}
                        onHeaderClick={() => handleAccordionClick(module.id)}
                      />
                    ))}
                  </div>
                </div>

                 <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg mb-8">
                    <h2 className="text-3xl font-bold text-white mb-4">Prerequisites</h2>
                     <ul className="space-y-3">
                        {course.prerequisites.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <ArrowRightIcon className="h-5 w-5 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                        </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg sticky top-24">
                    <h2 className="text-3xl font-bold text-white mb-4">About the Instructor</h2>
                    <div className="flex items-center mb-4">
                        <img src={course.instructor.image} alt={course.instructor.name} className="w-20 h-20 rounded-full mr-4 border-2 border-[#00f0ff]" />
                        <div>
                            <h3 className="text-xl font-bold text-white">{course.instructor.name}</h3>
                        </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{course.instructor.bio}</p>
                </div>
            </div>

        </div>

      </div>
    </div>
  );
};

export default CourseDetail;
