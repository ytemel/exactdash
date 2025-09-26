import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  iconPosition = 'right' 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
      <div className="flex items-center justify-between">
        {iconPosition === 'left' && icon && (
          <div className="flex-shrink-0 mr-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <span className="text-xl">{icon}</span>
            </div>
          </div>
        )}
        
        <div className={`flex-1 ${iconPosition === 'left' ? '' : 'mr-3'}`}>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        
        {iconPosition === 'right' && icon && (
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <span className="text-xl">{icon}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;