import { createContext, useContext } from 'react';

export const TasksContext = createContext(null);

export function useTasks() {
  const value = useContext(TasksContext);
  if (value === null) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return value;
}
