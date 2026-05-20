import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import FeedbackFormPage from './pages/FeedbackForm/FeedbackFormPage';
import HistoryPage from './pages/History/HistoryPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <FeedbackFormPage /> },
      { path: 'history', element: <HistoryPage /> },
    ],
  },
]);
