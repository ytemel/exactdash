import React from 'react';

interface SidebarNavProps {
  activePage?: string;
  onPageChange?: (pageId: string) => void;
}

const SidebarNav: React.FC<SidebarNavProps> = ({ activePage = 'overview', onPageChange }) => {
  const mainNavItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'knowledge-base', label: 'Knowledge Base'},
    { id: 'chat-settings', label: 'Chat Settings'},
    { id: 'account', label: 'Account'},
  ];

  const secondaryNavItems = [
    { id: 'refer-friend', label: 'Refer a Friend' },
    { id: 'support', label: 'Support' },
  ];

  const renderNavItem = (item: { id: string; label: string }) => {
    const isActive = activePage === item.id;
    return (
      <li key={item.id}>
        <button
          onClick={() => onPageChange?.(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
            isActive
              ? 'bg-blue-100 text-blue-700 font-medium'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {item.label}
        </button>
      </li>
    );
  };

  return (
    <div className="w-64 bg-gray-50 h-screen flex flex-col border-r border-gray-200 fixed left-0 top-0">
      {/* Logo Section */}
      <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <span className="font-semibold text-gray-900 text-lg">Exact</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {mainNavItems.map(renderNavItem)}
        </ul>
      </nav>

      {/* Secondary Navigation */}
      <div className="px-4 py-3 border-t border-gray-200 flex-shrink-0">
        <ul className="space-y-1">
          {secondaryNavItems.map(renderNavItem)}
        </ul>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 flex-shrink-0">
        <div className="text-xs text-gray-500">
          <p>Version 1.0.0</p>
          <p className="mt-1">© 2025 Exact</p>
        </div>
      </div>
    </div>
  );
};

export default SidebarNav;