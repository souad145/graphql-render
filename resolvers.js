import { fetchStudents, fetchStudentById, fetchCourses, fetchCoursesByStudent } from './fetcher.js';

export const resolvers = {
  Query: {
    students: async () => {
      return await fetchStudents();
    },
    student: async (_, { id }) => {
      const student = await fetchStudentById(id);
      const courses = await fetchCoursesByStudent(id);
      return { ...student, courses };
    },
    courses: async () => {
      return await fetchCourses();
    }
  }
};
