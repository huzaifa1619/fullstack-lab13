import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { priorities } from '../utils/priorities.js';
import { TasksContext } from './tasksContext.js';
import { tasksReducer } from './tasksReducer.js';
import { useToast } from './toastContext.js';

const storageKey = 'lab13.tasks';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!Array.isArray(saved)) return [];

    const ids = new Set();
    return saved.filter((task) => {
      if (!task || typeof task.id !== 'string' || !task.id || ids.has(task.id)
        || typeof task.title !== 'string' || !task.title.trim()
        || !priorities.includes(task.priority) || typeof task.done !== 'boolean'
        || !Number.isFinite(task.createdAt)) {
        return false;
      }
      ids.add(task.id);
      return true;
    });
  } catch {
    return [];
  }
}

export default function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, [], loadTasks);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch {
      // Keep the current tasks usable when storage is blocked or full.
    }
  }, [tasks]);

  const addTask = useCallback((title, priority) => {
    const id = crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
    const task = { id, title, priority, done: false, createdAt: Date.now() };
    dispatch({ type: 'add', payload: task });
    showToast('Task added');
  }, [showToast]);

  const toggleTask = useCallback((task) => {
    dispatch({ type: 'toggle', id: task.id });
    if (!task.done) showToast('Task completed');
  }, [showToast]);

  const editTask = useCallback((id, title, priority) => {
    dispatch({ type: 'edit', payload: { id, title, priority } });
    showToast('Task updated');
  }, [showToast]);

  const removeTask = useCallback((id) => {
    dispatch({ type: 'remove', id });
    showToast('Task deleted');
  }, [showToast]);

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'clearCompleted' });
  }, []);

  const value = useMemo(
    () => ({ tasks, addTask, toggleTask, editTask, removeTask, clearCompleted }),
    [tasks, addTask, toggleTask, editTask, removeTask, clearCompleted],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
