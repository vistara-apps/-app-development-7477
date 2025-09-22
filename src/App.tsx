import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { DiscoverPage } from './pages/DiscoverPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { MatchesPage } from './pages/MatchesPage';
import { ProfilePage } from './pages/ProfilePage';

function App() {
  const [activeTab, setActiveTab] = useState('discover');

  const renderPage = () => {
    switch (activeTab) {
      case 'discover':
        return <DiscoverPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'matches':
        return <MatchesPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DiscoverPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {renderPage()}
    </div>
  );
}

export default App;