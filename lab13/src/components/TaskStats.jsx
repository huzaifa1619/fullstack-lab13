import { useTasks } from '../context/tasksContext.js';

export default function TaskStats() {
  const { tasks } = useTasks();
  const counts = { high: 0, medium: 0, low: 0 };
  let completed = 0;

  for (const task of tasks) {
    counts[task.priority] += 1;
    if (task.done) completed += 1;
  }

  return (
    <section className="overview" aria-labelledby="overview-heading">
      <h2 id="overview-heading">Overview</h2>
      <dl className="stats">
        <div className="stat">
          <dt>Total tasks</dt>
          <dd>{tasks.length}</dd>
        </div>
        <div className="stat">
          <dt>Pending</dt>
          <dd>{tasks.length - completed}</dd>
        </div>
        <div className="stat">
          <dt>Completed</dt>
          <dd>{completed}</dd>
        </div>
        <div className="stat priority-stat">
          <dt>By priority</dt>
          <dd className="priority-totals">
            {Object.entries(counts).map(([priority, count]) => (
              <span key={priority} className={`priority priority-${priority}`}>{priority} <b>{count}</b></span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
