import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // đổi tên nếu file CSS toàn cục của bạn khác tên
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
