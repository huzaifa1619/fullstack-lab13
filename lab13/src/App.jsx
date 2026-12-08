import { useEffect } from 'react';
import BackToTop from './components/BackToTop.jsx';
import Header from './components/Header.jsx';
import OfflineBanner from './components/OfflineBanner.jsx';
import PerformanceDemo from './components/PerformanceDemo.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';
import { useTasks } from './context/tasksContext.js';

export default function App() {
  const { tasks } = useTasks();
  const pending = tasks.filter((task) => !task.done).length;

  useEffect(() => {
    document.title = pending > 0 ? `Planner (${pending})` : 'Planner';
  }, [pending]);

  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container main">
        <TaskStats />
        <div className="planner-grid">
          <TaskForm />
          <TaskList />
        </div>
        <PerformanceDemo />
      </main>
      <BackToTop />
    </>
  );
}
