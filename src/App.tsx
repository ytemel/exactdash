import React, { useState } from 'react';
import DashboardLayout from './components/DashboardLayout.tsx';
import Overview from './pages/Overview.tsx';
import KnowledgeBase from './pages/KnowledgeBase.tsx';
import ChatSettings from './pages/ChatSettings.tsx';
import Account from './pages/Account.tsx';
import Referral from './pages/Referral.tsx';

function App() {
  const [activePage, setActivePage] = useState('overview');

  const getPageTitle = (page: string) => {
    const titles = {
      'overview': 'Overview',
      'knowledge-base': 'Knowledge Base',
      'chat-settings': 'Chat Settings',
      'account': 'Account',
      'refer-friend': 'Refer a Friend',
    };
    return titles[page as keyof typeof titles] || 'Dashboard';
  };

  const renderPageContent = () => {
    switch (activePage) {
      case 'overview':
        return <Overview />;
      case 'knowledge-base':
        return <KnowledgeBase />;
      case 'chat-settings':
        return <ChatSettings />;
      case 'account':
        return <Account />;
      case 'refer-friend':
        return <Referral />;
      default:
        return (
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Welcome to Exact</h2>
            <p className="text-gray-600">Select a page from the sidebar to get started.</p>
          </div>
        );
    }
  };

  return (
    <DashboardLayout 
      activePage={activePage}
      pageTitle={getPageTitle(activePage)}
      organizationName="GlowGear"
      onPageChange={setActivePage}
    >
      {renderPageContent()}
    </DashboardLayout>
  );
}

export default App;