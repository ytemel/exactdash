import React from 'react';
import SidebarNav from './SidebarNav.tsx';
import TopBar from './TopBar.tsx';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activePage?: string;
  pageTitle?: string;
  organizationName?: string;
  onPageChange?: (pageId: string) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  activePage = 'overview',
  pageTitle = 'Dashboard',
  organizationName = 'GlowGear',
  onPageChange
}) => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <SidebarNav activePage={activePage} onPageChange={onPageChange} />
      
      {/* Main Content Area */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <TopBar 
          pageTitle={pageTitle}
          organizationName={organizationName}
        />
        
        {/* Page Content Container */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;