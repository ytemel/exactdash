import React from 'react';

interface QuickStatusCardProps {
  lastSyncDays?: number;
  syncsRemaining?: number;
  messagesUsed?: number;
  messageLimit?: number;
  crawlsUsed?: number;
  crawlLimit?: number;
  productsUsed?: number;
  productLimit?: number;
}

const QuickStatusCard: React.FC<QuickStatusCardProps> = ({
  lastSyncDays = 2,
  syncsRemaining = 2,
  messagesUsed = 420,
  messageLimit = 500,
  crawlsUsed = 1,
  crawlLimit = 2,
  productsUsed = 921,
  productLimit = 1000
}) => {
  const getUsageColor = (used: number, limit: number): string => {
    const percentage = (used / limit) * 100;
    if (percentage >= 100) return 'text-red-600';
    if (percentage > 80) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getUsagePercentage = (used: number, limit: number): number => {
    return Math.min((used / limit) * 100, 100);
  };

  const formatSyncStatus = (days: number, type: 'last' | 'next'): string => {
    if (days === 0) {
      return type === 'last' ? 'Today' : 'Available now';
    }
    if (days === 1) {
      return type === 'last' ? '1 day ago' : 'in 1 day';
    }
    return type === 'last' ? `${days} days ago` : `in ${days} days`;
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Quick Status</h3>
        <p className="text-sm text-gray-500 mt-1">Your current usage and sync status</p>
      </div>

      <div className="space-y-6">
        {/* Sync Status Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Last Sync</p>
              <p className="text-sm text-gray-600">
                {lastSyncDays === 0 ? 'Never' : formatSyncStatus(lastSyncDays, 'last')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Available Syncs Remaining</p>
              <p className="text-sm text-green-600 font-semibold">{syncsRemaining}</p>
            </div>
          </div>
        </div>

        {/* Usage Overview Section */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900">Remaining Usage</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Messages */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Messages</span>
                <span className={`text-sm font-medium ${getUsageColor(messagesUsed, messageLimit)}`}>
                  {messagesUsed} / {messageLimit}
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    getUsagePercentage(messagesUsed, messageLimit) >= 100 
                      ? 'bg-red-500' 
                      : getUsagePercentage(messagesUsed, messageLimit) > 80 
                        ? 'bg-yellow-500' 
                        : 'bg-green-500'
                  }`}
                  style={{ width: `${getUsagePercentage(messagesUsed, messageLimit)}%` }}
                />
              </div>
            </div>

            {/* Crawls */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Crawls</span>
                <span className={`text-sm font-medium ${getUsageColor(crawlsUsed, crawlLimit)}`}>
                  {crawlsUsed} / {crawlLimit}
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    getUsagePercentage(crawlsUsed, crawlLimit) >= 100 
                      ? 'bg-red-500' 
                      : getUsagePercentage(crawlsUsed, crawlLimit) > 80 
                        ? 'bg-yellow-500' 
                        : 'bg-green-500'
                  }`}
                  style={{ width: `${getUsagePercentage(crawlsUsed, crawlLimit)}%` }}
                />
              </div>
            </div>

            {/* Products */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Products</span>
                <span className={`text-sm font-medium ${getUsageColor(productsUsed, productLimit)}`}>
                  {productsUsed} / {productLimit}
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    getUsagePercentage(productsUsed, productLimit) >= 100 
                      ? 'bg-red-500' 
                      : getUsagePercentage(productsUsed, productLimit) > 80 
                        ? 'bg-yellow-500' 
                        : 'bg-green-500'
                  }`}
                  style={{ width: `${getUsagePercentage(productsUsed, productLimit)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuickStatusCard;