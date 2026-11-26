import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/navigation/Layout';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { SubjectPracticePage } from './pages/PracticeHub/SubjectPracticePage';
import { CodingPracticePage } from './pages/CodingPractice/CodingPracticePage';
import { ReactCodingPage } from './pages/ReactCoding/ReactCodingPage';
import { MockExamPage } from './pages/MockExam/MockExamPage';
import { AnalyticsPage } from './pages/Analytics/AnalyticsPage';
import { RevisionPage } from './pages/Revision/RevisionPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/practice/:subjectSlug" element={<SubjectPracticePage />} />
            <Route path="/coding/js" element={<CodingPracticePage />} />
            <Route path="/coding/react" element={<ReactCodingPage />} />
            <Route path="/mock-exam" element={<MockExamPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
