import { useState, useEffect } from 'react';
import './App.css';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import ResourceGallery from './components/ResourceGallery';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'resources'>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const handleLogout = () => {
    setIsAdmin(false);
    setShowAdminLogin(false);
    setCurrentView('home');
    window.location.hash = '#home';
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') setShowAdminLogin(true);
      else if (hash === '#resources') {
        setCurrentView('resources');
        setShowAdminLogin(false);
      } else {
        setCurrentView('home');
        setShowAdminLogin(false);
        // We only reset isAdmin if explicitly navigating away from admin settings
        // but for now, any non-admin hash can reset it for safety
        setIsAdmin(false);
      }
    };

    handleHashChange(); // Initial check
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (showAdminLogin && !isAdmin) {
    return (
      <div className="app">
        <CustomCursor />
        <AdminLogin onLogin={() => setIsAdmin(true)} />
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="app">
        <CustomCursor />
        <Navbar onLogout={handleLogout} />
        <main className="page-padding">
          <AdminDashboard />
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <CustomCursor />
      <Navbar onLogout={handleLogout} />

      {currentView === 'home' ? (
        <>
          <Hero />
          <main>
            <BentoGrid />
            {/* Minimal preview or section for resources can remain or be removed */}
            <section className="resources-cta">
              <div className="container">
                <h2>Ready to study?</h2>
                <p>Access our full library of categorized materials.</p>
                <a href="#resources" className="btn-primary">View Full Resources</a>
              </div>
            </section>
          </main>
        </>
      ) : (
        <main className="page-padding">
          <ResourceGallery />
        </main>
      )}
    </div>
  );
}

export default App;
