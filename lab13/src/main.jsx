import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import TasksProvider from './context/TasksProvider.jsx';
import ThemeProvider from './context/ThemeProvider.jsx';
import ToastProvider from './context/ToastProvider.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <TasksProvider>
          <App />
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);
