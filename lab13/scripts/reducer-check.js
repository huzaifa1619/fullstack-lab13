import assert from 'node:assert/strict';
import { tasksReducer } from '../src/context/tasksReducer.js';

const beforeAdd = Object.freeze([]);
const newTask = Object.freeze({
  id: 'task-1',
  title: 'Read chapter 1',
  priority: 'high',
  done: false,
  createdAt: 0,
});

const afterAdd = tasksReducer(beforeAdd, { type: 'add', payload: newTask });
console.log('Before add:', beforeAdd);
console.log('After add:', afterAdd);

const beforeToggle = Object.freeze(afterAdd);
const afterToggle = tasksReducer(beforeToggle, { type: 'toggle', id: newTask.id });
console.log('Before toggle:', beforeToggle);
console.log('After toggle:', afterToggle);

assert.deepEqual(beforeAdd, []);
assert.notEqual(afterAdd, beforeAdd);
assert.notEqual(afterToggle, beforeToggle);
assert.notEqual(afterToggle[0], beforeToggle[0]);
assert.equal(beforeToggle[0], newTask);
assert.equal(beforeToggle[0].done, false);
assert.equal(afterToggle[0].done, true);
console.log('Passed: add and toggle leave the previous arrays and task object unchanged.');

const edited = tasksReducer(beforeToggle, {
  type: 'edit',
  payload: { id: newTask.id, title: 'Read chapter 2', priority: 'low' },
});
assert.deepEqual(edited[0], { ...newTask, title: 'Read chapter 2', priority: 'low' });
assert.equal(newTask.title, 'Read chapter 1');
assert.deepEqual(tasksReducer(beforeToggle, { type: 'remove', id: newTask.id }), []);
assert.deepEqual(tasksReducer(afterToggle, { type: 'clearCompleted' }), []);
assert.deepEqual(tasksReducer(beforeToggle, { type: 'clearCompleted' }), beforeToggle);
assert.throws(() => tasksReducer(beforeToggle, { type: 'unknown' }), /Unknown task action/);
console.log('Passed: edit, remove, clearCompleted, and unknown-action checks.');
