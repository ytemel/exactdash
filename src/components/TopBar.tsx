import React from 'react';

interface TopBarProps {
  pageTitle?: string;
  organizationName?: string;
}

const TopBar: React.FC<TopBarProps> = ({ 
  pageTitle = 'Exact Dashboard',
  organizationName = 'My Company'
}) => {
  return (
    <div className="w-full h-16 flex justify-between items-center px-6 bg-white border-b shadow-sm">
      {/* Left Side - Page Title */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{pageTitle}</h1>
      </div>
      
      {/* Right Side - Organization, User, and Actions */}
      <div className="flex items-center gap-4">
        {/* Organization */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
            <span className="text-blue-600 text-xs font-medium">🏢</span>
          </div>
          <span className="text-sm text-gray-700 font-medium">{organizationName}</span>
        </div>
        
        {/* Divider */}
        <div className="w-px h-6 bg-gray-200"></div>
        
        {/* User Avatar */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-600">JD</span>
          </div>
          <span className="text-sm text-gray-700">John Doe</span>
        </div>
        
        {/* Logout Button */}
        <button className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1 rounded transition-colors">
          Logout
        </button>
      </div>
    </div>
  );
};

export default TopBar;