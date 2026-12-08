import { priorities } from './priorities.js';

const topics = ['Algebra', 'Biology', 'Chemistry', 'History', 'Physics', 'Writing'];

export function generateTasks(count) {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(4, '0');
    const topic = topics[index % topics.length];
    const priority = priorities[Math.floor(index / topics.length) % priorities.length];

    return { id: index + 1, title: `${topic} practice ${number}`, priority };
  });
}
