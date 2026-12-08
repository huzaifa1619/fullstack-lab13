export default function TaskFilters({ filter, setFilter }) {
  return (
    <label className="filter-field">
      <span className="sr-only">Task status</span>
      <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">All tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
    </label>
  );
}
