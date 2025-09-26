import React from 'react';
import Sidebar from './Sidebar.tsx';
import TopBar from './TopBar.tsx';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
  pageTitle: string;
  showActionButton?: boolean;
  actionButtonText?: string;
  onActionClick?: () => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  activeSection,
  onSectionChange,
  pageTitle,
  showActionButton,
  actionButtonText,
  onActionClick,
}) => {
  return (
    <div className="h-screen flex bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={onSectionChange} 
      />
      
      <div className="flex-1 flex flex-col">
        <TopBar
          title={pageTitle}
          showActionButton={showActionButton}
          actionButtonText={actionButtonText}
          onActionClick={onActionClick}
        />
        
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;