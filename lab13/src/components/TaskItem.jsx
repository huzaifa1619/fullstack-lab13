import { memo, useState } from 'react';
import { priorities } from '../utils/priorities.js';
import Button from './ui/Button.jsx';

const TaskItem = memo(function TaskItem({ task, onToggle, onEdit, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  const [error, setError] = useState('');
  const errorId = `edit-error-${task.id}`;

  function startEditing() {
    setTitle(task.title);
    setPriority(task.priority);
    setError('');
    setEditing(true);
  }

  function saveChanges(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Enter a task title.');
      return;
    }

    onEdit(task.id, trimmedTitle, priority);
    setEditing(false);
  }

  return (
    <li className="task-item">
      {editing ? (
        <form className="edit-form" onSubmit={saveChanges} aria-label={`Edit ${task.title}`}>
          <label className="field">
            Edit title
            <input
              autoFocus
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setError('');
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
            />
          </label>
          <label className="field">
            Edit priority
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              {priorities.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          </label>
          {error && <p id={errorId} className="field-error" role="alert">{error}</p>}
          <div className="row-actions edit-actions">
            <Button type="submit" size="sm">Save</Button>
            <Button variant="secondary" size="sm" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      ) : (
        <div className="task-row">
          <label className="task-check check-label">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task)}
              aria-label={`Mark ${task.title} as ${task.done ? 'pending' : 'completed'}`}
            />
            <span className={task.done ? 'task-title is-done' : 'task-title'}>{task.title}</span>
          </label>
          <span className={`priority priority-${task.priority}`}>{task.priority}</span>
          <div className="row-actions">
            <Button variant="ghost" size="sm" onClick={startEditing} aria-label={`Edit ${task.title}`}>Edit</Button>
            <Button variant="danger" size="sm" onClick={() => onRemove(task.id)} aria-label={`Delete ${task.title}`}>
              Delete
            </Button>
          </div>
        </div>
      )}
    </li>
  );
});

export default TaskItem;
