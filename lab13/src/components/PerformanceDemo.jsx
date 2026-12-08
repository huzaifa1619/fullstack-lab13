import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce.js';
import { generateTasks } from '../utils/generateTasks.js';
import { priorities } from '../utils/priorities.js';

const demoTasks = generateTasks(5000);
const titleOrder = (first, second) => first.title.localeCompare(second.title);

export default function PerformanceDemo() {
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('all');
  const [sort, setSort] = useState('title');
  const [tinted, setTinted] = useState(false);
  const debouncedQuery = useDebounce(query, 500);

  const matches = useMemo(() => {
    console.log('filtering...');
    const search = debouncedQuery.trim().toLowerCase();
    const filtered = demoTasks.filter((task) => (
      (priority === 'all' || task.priority === priority) && task.title.toLowerCase().includes(search)
    ));

    return filtered.sort((first, second) => {
      if (sort === 'priority') {
        const difference = priorities.indexOf(second.priority) - priorities.indexOf(first.priority);
        if (difference !== 0) return difference;
      }
      return titleOrder(first, second);
    });
  }, [debouncedQuery, priority, sort]);

  const visibleTasks = matches.slice(0, 50);

  return (
    <section className="panel performance" aria-labelledby="performance-heading">
      <div className="section-heading demo-heading">
        <div>
          <h2 id="performance-heading">Performance demo</h2>
          <p>Explore {demoTasks.length.toLocaleString('en-US')} sample tasks, separate from your study plan.</p>
        </div>
        <label className="check-label tint-control">
          <input type="checkbox" checked={tinted} onChange={(event) => setTinted(event.target.checked)} />
          Tint results
        </label>
      </div>
      <div className="demo-filters">
        <label className="field">
          Search sample tasks
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title" />
        </label>
        <label className="field">
          Priority filter
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="all">All priorities</option>
            {priorities.map((level) => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
        <label className="field">
          Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="title">Title</option>
            <option value="priority">Priority (high first)</option>
          </select>
        </label>
      </div>
      <p className="demo-count" role="status">
        {query !== debouncedQuery ? 'Searching...' : `Showing ${visibleTasks.length} of ${matches.length.toLocaleString('en-US')} matches`}
      </p>
      {visibleTasks.length > 0 ? (
        <ul className={tinted ? 'demo-list demo-list-tinted' : 'demo-list'}>
          {visibleTasks.map((task) => (
            <li key={task.id}>
              <span>{task.title}</span>
              <span className={`priority priority-${task.priority}`}>{task.priority}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">No sample tasks match your search.</p>
      )}
    </section>
  );
}
