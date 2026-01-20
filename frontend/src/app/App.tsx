import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import InputPage from './components/InputPage';
import ProcessingPage from './components/ProcessingPage';
import OutputPage from './components/OutputPage';
import EvaluationPage from './components/EvaluationPage';
import SuggestionsPage from './components/SuggestionsPage';

type Page = 'login' | 'dashboard' | 'input' | 'processing' | 'output' | 'evaluation' | 'suggestions';

interface ResearchData {
  topic: string;
  uploadedFiles: File[];
  generatedReview?: any;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentReviewId, setCurrentReviewId] = useState<string | null>(null);
  const [researchData, setResearchData] = useState<ResearchData>({
    topic: '',
    uploadedFiles: []
  });

  // Check for existing token on load
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setIsAuthenticated(true);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (token: string, user: any) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setCurrentPage('login');
    setResearchData({ topic: '', uploadedFiles: [] });
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleSubmitInput = (topic: string, files: File[], reviewId: string) => {
    setResearchData({ topic, uploadedFiles: files });
    setCurrentReviewId(reviewId);
    setCurrentPage('processing');
  };

  const handleProcessingComplete = (review: any) => {
    setResearchData(prev => ({ ...prev, generatedReview: review }));
    setCurrentPage('output');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'dashboard':
        return <Dashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'input':
        return <InputPage onSubmit={handleSubmitInput} onNavigate={navigateTo} />;
      case 'processing':
        return <ProcessingPage
          topic={researchData.topic}
          reviewId={currentReviewId}
          onComplete={handleProcessingComplete}
          onNavigate={navigateTo}
        />;
      case 'output':
        return <OutputPage
          review={researchData.generatedReview}
          onNavigate={navigateTo}
        />;
      case 'evaluation':
        return <EvaluationPage
          review={researchData.generatedReview}
          onNavigate={navigateTo}
        />;
      case 'suggestions':
        return <SuggestionsPage
          review={researchData.generatedReview}
          onNavigate={navigateTo}
        />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
    </div>
  );
}
