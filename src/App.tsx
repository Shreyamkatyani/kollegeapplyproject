import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import UniversityLandingPage from './components/UniversityLandingPage';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/' || path === '') {
        setCurrentPage('home');
      } else {
        setCurrentPage(path.replace('/', ''));
      }
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (slug: string) => {
    setCurrentPage(slug);
    window.history.pushState({}, '', `/${slug}`);
    window.scrollTo(0, 0);
  };

  const navigateHome = () => {
    setCurrentPage('home');
    window.history.pushState({}, '', '/');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const universities = ['manipal', 'bits-pilani'];
    const uniName = currentPage === 'manipal'
      ? 'Manipal Academy of Higher Education'
      : currentPage === 'bits-pilani'
      ? 'BITS Pilani'
      : 'University Portal';

    if (currentPage === 'home') {
      document.title = 'University Portal - Your Gateway to Premier Education';
    } else if (universities.includes(currentPage)) {
      document.title = `${uniName} - Admissions 2025`;
    }
  }, [currentPage]);

  if (currentPage === 'home') {
    return <HomePage onNavigate={navigate} />;
  }

  if (currentPage === 'manipal' || currentPage === 'bits-pilani') {
    return <UniversityLandingPage slug={currentPage} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <button
          onClick={navigateHome}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default App;
