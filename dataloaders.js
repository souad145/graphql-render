// dataloaders.js
import DataLoader from 'dataloader';
import { fetchCoursesByStudent } from './fetcher.js';

export const createCourseLoader = () =>
  new DataLoader(async (studentIds) => {
    const promises = studentIds.map(id => fetchCoursesByStudent(id));
    return await Promise.all(promises);
  });
