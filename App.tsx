import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FeedProvider } from './context/FeedContext';
import Navigation from './components/Navigation';
import MobileMenu from './components/MobileMenu';
import Login from './pages/Login';
import SocialFeed from './pages/SocialFeed';
import Blog from './pages/Blog';
import Chat from './pages/Chat';
import Games from './pages/Games';
import Media from './pages/Media';
import Communities from './pages/Communities';
import Notifications from './pages/Notifications';
import CameraStudio from './pages/CameraStudio';
import LiveTV from './pages/LiveTV';
import History from './pages/History';
import SearchProfiles from './pages/SearchProfiles';

const App: React.FC = () => {
  // Check both localStorage (Saved) and sessionStorage (Not saved, temp)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('omni_auth') === 'true' || sessionStorage.getItem('omni_auth') === 'true';
  });

  const handleLogin = (email: string, remember: boolean) => {
    if (remember) {
      localStorage.setItem('omni_auth', 'true');
    } else {
      sessionStorage.setItem('omni_auth', 'true');
    }
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('omni_auth');
    sessionStorage.removeItem('omni_auth');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <FeedProvider>
      <Router>
        <div className="flex h-screen bg-dark text-white overflow-hidden font-sans">
          {/* Sidebar Desktop */}
          <Navigation onLogout={handleLogout} />

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto relative w-full">
            <Routes>
              <Route path="/" element={<Navigate to="/feed" replace />} />
              <Route path="/feed" element={<SocialFeed />} />
              <Route path="/social/:platform" element={<SocialFeed />} />
              <Route path="/search" element={<SearchProfiles />} />
              <Route path="/communities" element={<Communities />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/games" element={<Games />} />
              <Route path="/tv" element={<Media />} />
              <Route path="/live" element={<LiveTV />} />
              <Route path="/studio" element={<CameraStudio />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </main>

          {/* Mobile Bottom Menu */}
          <MobileMenu />
        </div>
      </Router>
    </FeedProvider>
  );
};

export default App;