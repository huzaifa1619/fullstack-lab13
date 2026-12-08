import { useTasks } from '../context/tasksContext.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import TaskFilters from './TaskFilters.jsx';
import TaskItem from './TaskItem.jsx';
import Button from './ui/Button.jsx';

export default function TaskList() {
  const { tasks, toggleTask, editTask, removeTask, clearCompleted } = useTasks();
  const [storedFilter, setFilter] = useLocalStorage('lab13.filter', 'all');
  const filter = ['pending', 'completed'].includes(storedFilter) ? storedFilter : 'all';

  const visibleTasks = tasks.filter((task) => filter === 'all' || task.done === (filter === 'completed'));
  const hasCompleted = tasks.some((task) => task.done);

  return (
    <section className="panel task-list-panel" aria-labelledby="task-list-heading">
      <div className="section-heading">
        <h2 id="task-list-heading">My tasks</h2>
        <TaskFilters filter={filter} setFilter={setFilter} />
      </div>
      {visibleTasks.length > 0 ? (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} onEdit={editTask} onRemove={removeTask} />
          ))}
        </ul>
      ) : (
        <p className="empty-state">
          {tasks.length === 0 ? 'No tasks yet. Add one to get started.' : `No ${filter} tasks.`}
        </p>
      )}
      {hasCompleted && (
        <div className="list-footer">
          <Button variant="ghost" size="sm" onClick={clearCompleted}>Clear completed</Button>
        </div>
      )}
    </section>
  );
}
