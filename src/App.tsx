import { useState } from 'react';
import { CartProvider } from './store/cartStore.tsx';
import HomePage from './components/HomePage';
import CatalogPage from './components/CatalogPage';
import SideMenu from './components/SideMenu';
import InfoPage from './components/InfoPage';
import AreasPage from './components/AreasPage';
import TermsPage from './components/TermsPage';

type Page = 'home' | 'catalog' | 'info' | 'areas' | 'terms';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onMenuOpen={() => setMenuOpen(true)}
          />
        );
      case 'catalog':
        return (
          <CatalogPage
            onMenuOpen={() => setMenuOpen(true)}
          />
        );
      case 'info':
        return (
          <InfoPage
            onMenuOpen={() => setMenuOpen(true)}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'areas':
        return (
          <AreasPage
            onMenuOpen={() => setMenuOpen(true)}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'terms':
        return (
          <TermsPage
            onMenuOpen={() => setMenuOpen(true)}
            onBack={() => setCurrentPage('home')}
          />
        );
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onMenuOpen={() => setMenuOpen(true)}
          />
        );
    }
  };

  return (
    <CartProvider>
      <div className={darkMode ? 'dark' : ''}>
        <SideMenu
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          onNavigate={handleNavigate}
          currentPage={currentPage}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />
        {renderPage()}

        {/* Lupitor Voice Agent Widget */}
        <div style={{ position: 'fixed', bottom: '12px', right: '12px', zIndex: 9999 }}>
          <iframe
            src="https://demos.lupitor.com/embed/voice?campaign=ordering-agent-289&apiKey=acr_31b7209796d4a426c40450fd7a4292aaa57cf91824d6d807"
            allow="microphone"
            style={{ width: '210px', height: '70px', border: 'none', borderRadius: '35px' }}
          />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
