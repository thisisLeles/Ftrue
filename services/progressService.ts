
const PROGRESS_KEY = 'foreignTrueCourseProgress';

type CourseProgress = {
  [courseId: number]: string[]; // Array of completed module IDs
};

/**
 * Retrieves the entire progress object from localStorage.
 */
const getProgress = (): CourseProgress => {
  try {
    const progressJson = localStorage.getItem(PROGRESS_KEY);
    return progressJson ? JSON.parse(progressJson) : {};
  } catch (error) {
    console.error("Could not parse course progress from localStorage", error);
    return {};
  }
};

/**
 * Saves the entire progress object to localStorage.
 */
const saveProgress = (progress: CourseProgress) => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Could not save course progress to localStorage", error);
  }
};

/**
 * Retrieves the completed module IDs for a specific course.
 */
export const getProgressForCourse = (courseId: number): string[] => {
  const progress = getProgress();
  return progress[courseId] || [];
};

/**
 * Toggles the completion status of a module for a given course and saves it.
 * @returns The new array of completed module IDs for the course.
 */
export const toggleModuleCompletion = (courseId: number, moduleId: string): string[] => {
  const progress = getProgress();
  const courseModules = progress[courseId] || [];

  const moduleIndex = courseModules.indexOf(moduleId);

  if (moduleIndex > -1) {
    // Module is already completed, so un-complete it
    courseModules.splice(moduleIndex, 1);
  } else {
    // Module is not completed, so complete it
    courseModules.push(moduleId);
  }

  progress[courseId] = courseModules;
  saveProgress(progress);
  return courseModules;
};


/**
 * Calculates the completion percentage for a given course.
 */
export const getCourseProgress = (courseId: number, totalModules: number): number => {
    if (totalModules === 0) return 0;

    const completedModules = getProgressForCourse(courseId);
    return (completedModules.length / totalModules) * 100;
};
