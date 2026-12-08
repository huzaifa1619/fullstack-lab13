# Study Planner · Lab 13

Study Planner is a Vite and React application for CS-301L. Use it to add, complete, edit, filter, and delete study tasks. Tasks, the theme, and the selected task status filter stay in the browser across reloads. The performance demo has its own set of 5,000 sample tasks.

## Run the project

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+ on newer lines. Install the dependencies and start Vite from `lab13/`.

```bash
npm ci
npm run dev
```

Open the local address Vite prints. Verify the project with these commands in a second terminal.

```bash
npm run build
npm run lint
node scripts/reducer-check.js
```

`npm run preview` serves the production build locally after a successful build.

The production build passed, lint reported zero diagnostics across 30 files, and the reducer assertions passed. The Chrome checks covered task operations, reloads, malformed and blocked storage, offline mode, keyboard focus, effect cleanup, toast expiration, and a 360 px viewport. Chrome reported zero console warnings and errors during the checks.

## Component tree

```text
StrictMode
└── ThemeProvider
    └── ToastProvider
        ├── TasksProvider
        │   └── App
        │       ├── Header
        │       │   ├── ClockWidget (when enabled)
        │       │   └── ThemeToggle
        │       ├── OfflineBanner
        │       ├── TaskStats
        │       ├── TaskForm
        │       ├── TaskList
        │       │   ├── TaskFilters
        │       │   └── TaskItem (one per visible task)
        │       ├── PerformanceDemo
        │       └── BackToTop
        └── Toast (one per active message)
```

`Button` is the shared button component. The tasks provider uses `showToast` from the provider above it. Only `ThemeToggle` reads Theme Context. The rest of the UI gets theme colours from CSS variables on the root element.

## The six graded tasks

1. **Effects (3 marks).** `ClockWidget` reads a fresh `Date` every second and clears its interval when hidden. `BackToTop` listens for scrolling and appears above 300 px. `App` sets the tab title from the pending count.
2. **Refs and memoization (3 marks).** A DOM ref focuses the task input at startup and after a valid submission. The Add button tracks activations in a ref and logs the count. `PerformanceDemo` debounces search and memoizes the filtering and sorting of its sample data.
3. **Reducer and task context (4 marks).** `TasksProvider` creates task IDs and timestamps before dispatching. The reducer uses spread, `map`, and `filter` for immutable updates. `TaskForm`, `TaskList`, `TaskStats`, and `App` read the context directly. The provider loads tasks with the lazy initializer and saves them in an effect. `TaskItem` edits title and priority in place.
4. **Custom hooks (4 marks).** The app persists preferences, waits for typing to settle before searching, responds to connection changes, and focuses the New task input when `N` is pressed outside an editable control.
5. **Theme, toast, and render optimization (3 marks).** `ThemeProvider` sets `data-theme` and remembers the selection. `ToastProvider` keeps `showToast` stable and removes each toast after three seconds. Each provider memoizes its value. `memo` and stable handlers let unchanged task items skip rendering.
6. **Structure, documentation, and checks (3 marks).** The project uses separate component, hook, context, and utility files. The npm scripts build and lint the application, and the reducer script checks the update logic in Node.js.

### Why the Add counter uses a ref

The counter is only read when an activation is logged. Updating `addClicks.current` preserves the count between renders without requesting a rerender. A state variable makes sense when the count must appear in the UI. Pressing Enter in the form can activate its submit button and count as a button activation.

### Try the memoization demo

1. Open the browser Console and scroll to **Performance demo**. It starts with 50 visible results out of 5,000 sample tasks.
2. Clear the Console. Search for `physics` and wait for `Searching...` to disappear. Change **Priority filter** or **Sort by** and confirm `filtering...` prints as the criteria change.
3. Toggle **Tint results**. The list background changes and the Console entry count stays the same. Capture the list, checkbox, and Console together.

The sample array is created at module level. `useMemo` depends on the debounced search, priority, and sort. Calling `filter()` creates a new array, which is then sorted. Only the first 50 matches are shown. In development, React Strict Mode can run the calculation twice per change and print `Clock stopped` during its initial effect cleanup check.

### Verify the reducer

Run `node scripts/reducer-check.js` from `lab13/`. The original array prints as empty after adding. The state before toggling still shows `done: false`, while the new task object shows `done: true`. The script freezes the inputs and asserts that the old references and values stay intact. It also checks edit, remove, clear completed, and the error for unknown actions.

### Verify `React.memo` in React DevTools

1. Run the development server and add two tasks. Open the React DevTools **Components** tab, open its settings, and enable **Highlight updates when components render**.
2. Click **Dark mode**. Look for the theme control to highlight while the `TaskItem` rows keep their previous props. Capture the result with the setting enabled.
3. Mark one task completed. Look for that row to highlight. This comparison helps confirm the highlighting is enabled.

The isolated Chrome test profile had no React DevTools extension. Chrome precise JavaScript coverage recorded eight calls to `TaskItem` during the measured add and completion actions and zero during the theme toggle. Toggling **Tint results** added zero `filtering...` logs. It still takes the React DevTools steps above to capture the requested highlighting evidence.

The reducer keeps existing task objects by reference when it updates a different row. Each row gets the same action functions from `TasksProvider` across renders. `memo` compares these props, and CSS repaints the theme using variables without a theme subscription in the row.

## Hook reference

Paths are relative to `src/`.

| Hook | File | Purpose |
| --- | --- | --- |
| `useState` | `components/{Header,ClockWidget,BackToTop,TaskForm,TaskItem,PerformanceDemo}.jsx`, `context/ToastProvider.jsx`, `hooks/{useLocalStorage,useDebounce,useOnlineStatus}.js` | Holds UI values including clock visibility, form drafts, search controls, and active toasts. |
| `useEffect` | `App.jsx`, `components/{ClockWidget,BackToTop,TaskForm}.jsx`, `context/{TasksProvider,ThemeProvider,ToastProvider}.jsx`, `hooks/{useLocalStorage,useDebounce,useOnlineStatus,useKeyPress}.js` | Synchronizes with the DOM, storage, listeners, and timers. Cleans up subscriptions and timers when appropriate. |
| `useRef` | `components/TaskForm.jsx`, `context/ToastProvider.jsx` | Keeps the input DOM reference, Add count, and timeout IDs across renders. |
| `useMemo` | `components/PerformanceDemo.jsx`, `context/{TasksProvider,ThemeProvider,ToastProvider}.jsx` | Reuses the demo query result and each context value while dependencies stay the same. |
| `useCallback` | `components/TaskForm.jsx`, `context/{TasksProvider,ThemeProvider,ToastProvider}.jsx` | Keeps the focus, task action, theme toggle, and toast functions stable. |
| `useReducer` | `context/TasksProvider.jsx` | Loads saved tasks once on mount and applies task actions through `tasksReducer`. |
| `useContext` | `context/{tasksContext,themeContext,toastContext}.js` | Reads the nearest provider via each context hook. |
| `useTasks` | `App.jsx`, `components/{TaskForm,TaskList,TaskStats}.jsx` | Gives the app and task views access to real tasks and their actions. |
| `useTheme` | `components/ThemeToggle.jsx` | Gives the header control the current theme and the toggle action. |
| `useToast` | `context/TasksProvider.jsx` | Gives task actions the `showToast` function. |
| `useLocalStorage(key, initial)` | `hooks/useLocalStorage.js` | Gives `ThemeProvider` and `TaskList` a stored JSON value and React's stable setter, which supports functional updates. Use a fixed key for each preference. |
| `useDebounce(value, delay)` | `hooks/useDebounce.js` | Gives `PerformanceDemo` a query that changes 500 ms after typing stops. A new keystroke cancels the pending update. |
| `useOnlineStatus()` | `hooks/useOnlineStatus.js` | Gives `OfflineBanner` the browser's connection state and updates it on `online` or `offline` events. |
| `useKeyPress(key, handler)` | `hooks/useKeyPress.js` | Lets `TaskForm` handle the `N` key to focus its title field. Text-entry controls and modified shortcuts are ignored. |

`memo` is a component wrapper. `TaskItem.jsx` uses it to skip renders when its props stay the same.

## Screenshot checklist

Save the lab evidence in `screenshots/`. The app images use an isolated browser session with sample study tasks added through the UI.

| Task | In `screenshots/` | Capture in your desktop browser or terminal |
| --- | --- | --- |
| 1 | `task1.png` shows the clock. `task1-back-to-top.png` shows the button while scrolled. | Add a pending task and capture the browser tab above the page as `task1-title.png`. Open and clear the Console, uncheck **Show clock**, and capture the `Clock stopped` message as `task1-cleanup.png`. |
| 2 | `task2.png` shows the focused input and 5,000-task demo. `task2-filtered.png` shows search, priority, and sorting. | Clear the Console and use **Add task** twice. Capture the count as `task2-clicks.png`. Follow the memoization demo above and save the Console and tinted results as `task2-memo.png`. |
| 3 | `task3.png` shows real tasks and stats. `task3-edit.png` shows the edit form. `task3-reload.png` shows the tasks and selected filter after a real reload. | Run the reducer check in the terminal and capture the before-and-after states and pass messages as `task3-reducer.png`. |
| 4 | `task4.png` shows `Searching...`. `task4-shortcut.png` shows focus after pressing `N`. `task4-offline.png` shows the banner under Chrome offline emulation. | Add a task, change the theme and select a task status. In DevTools open **Application → Storage → Local storage**, select the planner origin, and capture `lab13.tasks`, `lab13.theme`, and `lab13.filter` as `task4-storage.png`. To reproduce the banner, use **Network → Offline**, then return to **No throttling**. |
| 5 | `task5.png`, `task5-dark.png`, and `task5-toast.png` show both themes and a toast. | Follow the React DevTools steps above and save the highlighting experiment as `task5-highlight.png`. |
| 6 | Project files and README are in `lab13/`. | Run `npm run build` and `npm run lint` in one terminal and capture both successful commands as `task6.png`. Capture the IDE explorer and this README as `task6-structure.png`. |

## Reflection answers

1. **Why must Hooks stay at the top level?** React relies on the same order of Hook calls on each render. A condition or loop can change that order, causing React to associate state or effects with the wrong call.
2. **What does effect cleanup do?** Cleanup reverses the effect's setup. React calls it before the effect reruns with new dependencies and when the component unmounts. Without it, repeated clock mounts could leave multiple intervals ticking.
3. **How do `useRef` and `useState` differ?** Both keep values between renders. Updating state requests a render. Changing a ref does not, so a DOM element or a console-only counter fits a ref.
4. **When do memoization tools have limited value?** A cheap calculation or a function that changes on every render may cost less to recreate. `React.memo` can still render a component when a prop changes reference, its own state changes, or a context it reads changes.
5. **Why use a pure reducer?** `useReducer` helps when related updates can be named as actions, such as editing and clearing tasks. A pure reducer returns the same result for the same inputs and leaves previous state intact, so React can safely call it again.
6. **How does Context help with prop drilling?** Context lets a descendant read shared data without intermediate components forwarding it. Consumers update when the provider value changes identity. Memoizing that value and keeping unrelated state in separate contexts limits extra updates.

## GitHub submission

Place this project in `lab13/` inside your existing repository. `.gitignore` excludes `node_modules/` and `dist/`. After copying the project and reviewing the evidence, run these commands from your repository root.

```bash
git add -- lab13
git diff --cached --stat
git commit -m "Lab 13 - Hooks, custom hooks and Context API"
git push -u origin HEAD
```
