import { Navigate, Route, Routes } from 'react-router';
import TimelinePage from '@/pages/TimelinePage';
import { FormPage } from '@/pages/FormPage';
import { GridPage } from '@/pages/GridPage';
import Layout from '@/Layout';
import '@/App.css';

export const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/grid" replace />} />
        <Route path="/grid" element={<GridPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="*" element={<Navigate to="/grid" replace />} />
      </Routes>
    </Layout>
  );
};
