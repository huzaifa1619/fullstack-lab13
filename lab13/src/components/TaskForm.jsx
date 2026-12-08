import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext.js';
import { useKeyPress } from '../hooks/useKeyPress.js';
import { priorities } from '../utils/priorities.js';
import Button from './ui/Button.jsx';

export default function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const addClicks = useRef(0);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  useKeyPress('n', focusInput);

  function countClick() {
    addClicks.current += 1;
    console.log(`Add clicked: ${addClicks.current}`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Enter a task title.');
      focusInput();
      return;
    }

    addTask(trimmedTitle, priority);
    setTitle('');
    setError('');
    focusInput();
  }

  return (
    <section className="panel task-form" aria-labelledby="new-task-heading">
      <h2 id="new-task-heading">New task</h2>
      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="new-task">Task title</label>
          <input
            id="new-task"
            ref={inputRef}
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError('');
            }}
            placeholder="e.g. Review lecture notes"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'new-task-error' : undefined}
          />
          {error && <p id="new-task-error" className="field-error" role="alert">{error}</p>}
        </div>
        <label className="field">
          Priority
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            {priorities.map((level) => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
        <Button type="submit" onClick={countClick}>Add task</Button>
      </form>
      <p className="shortcut">Press <kbd>N</kbd> to jump here</p>
    </section>
  );
}
