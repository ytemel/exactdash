import React from 'react';

interface SubscriptionUsageMetersProps {
  messagesUsed: number;
  messageLimit: number;
  syncsUsed: number;
  syncLimit: number;
  productsUsed: number;
  productLimit: number;
}

interface UsageMeterProps {
  label: string;
  used: number;
  limit: number;
  icon?: string;
}

const SubscriptionUsageMeters: React.FC<SubscriptionUsageMetersProps> = ({
  messagesUsed,
  messageLimit,
  syncsUsed,
  syncLimit,
  productsUsed,
  productLimit,
}) => {
  const UsageMeter: React.FC<UsageMeterProps> = ({ label, used, limit, icon }) => {
    const percentage = Math.min((used / limit) * 100, 100);
    
    const getProgressColor = (percentage: number): string => {
      if (percentage >= 100) return 'bg-red-500';
      if (percentage > 80) return 'bg-yellow-500';
      return 'bg-blue-600';
    };

    const getStatusText = (percentage: number): { text: string; color: string } => {
      if (percentage >= 100) return { text: 'Limit reached', color: 'text-red-600' };
      if (percentage > 80) return { text: 'Near limit', color: 'text-yellow-600' };
      return { text: 'Good', color: 'text-green-600' };
    };

    const status = getStatusText(percentage);

    return (
      <div className="space-y-2">
        {/* Label and Usage Numbers */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon && <span className="text-sm">{icon}</span>}
            <span className="text-sm font-medium text-gray-700">{label}</span>
          </div>
          <div className="text-sm text-gray-600">
            {used.toLocaleString()} / {limit.toLocaleString()}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all duration-300 ease-in-out ${getProgressColor(percentage)}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          
          {/* Status Badge */}
          <div className="flex items-center justify-between mt-1">
            <span className={`text-xs font-medium ${status.color}`}>
              {status.text}
            </span>
            <span className="text-xs text-gray-500">
              {percentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Usage Overview</h3>
        <p className="text-sm text-gray-500 mt-1">Current usage against your plan limits</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UsageMeter
          label="Messages Used"
          used={messagesUsed}
          limit={messageLimit}
          icon="💬"
        />
        
        <UsageMeter
          label="Syncs Used"
          used={syncsUsed}
          limit={syncLimit}
          icon="🔄"
        />
        
        <UsageMeter
          label="Products in DB"
          used={productsUsed}
          limit={productLimit}
          icon="📦"
        />
      </div>

      {/* Summary Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {((messagesUsed / messageLimit) * 100).toFixed(0)}%
            </div>
            <div className="text-xs text-gray-500">Messages used</div>
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {((syncsUsed / syncLimit) * 100).toFixed(0)}%
            </div>
            <div className="text-xs text-gray-500">Syncs used</div>
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {((productsUsed / productLimit) * 100).toFixed(0)}%
            </div>
            <div className="text-xs text-gray-500">Storage used</div>
          </div>
        </div>
      </div>

      {/* Warning Messages */}
      <div className="mt-4 space-y-2">
        {[
          { used: messagesUsed, limit: messageLimit, name: 'messages' },
          { used: syncsUsed, limit: syncLimit, name: 'syncs' },
          { used: productsUsed, limit: productLimit, name: 'products' },
        ].map((item, index) => {
          const percentage = (item.used / item.limit) * 100;
          if (percentage >= 100) {
            return (
              <div key={index} className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm text-red-700">
                  You've reached your {item.name} limit. Consider upgrading your plan.
                </span>
              </div>
            );
          }
          if (percentage > 80) {
            return (
              <div key={index} className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-yellow-700">
                  You're approaching your {item.name} limit ({percentage.toFixed(0)}% used).
                </span>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default SubscriptionUsageMeters;