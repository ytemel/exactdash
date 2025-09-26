import React, { useState } from 'react';

interface SyncStatusCardProps {
  lastSyncDate?: string;
  syncsRemaining?: number;
  productsCount?: number;
  syncInProgress?: boolean;
  onSync?: () => void;
}

const SyncStatusCard: React.FC<SyncStatusCardProps> = ({
  lastSyncDate = '2025-09-24T14:30:00Z',
  syncsRemaining = 2,
  productsCount = 921,
  syncInProgress = false,
  onSync
}) => {
  const [isSyncing, setIsSyncing] = useState(syncInProgress);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffDays > 0) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else if (diffMinutes > 0) {
      return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  const syncAvailable = syncsRemaining > 0;

  const handleSync = async () => {
    if (syncAvailable && !isSyncing) {
      setIsSyncing(true);
      onSync?.();
      
      // Mock sync process
      setTimeout(() => {
        setIsSyncing(false);
        console.log('Sync completed successfully');
      }, 3000);
    }
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Product Sync Status</h3>
        <p className="text-sm text-gray-500 mt-1">Manage your product database synchronization</p>
      </div>

      <div className="space-y-6">
        {/* Sync Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{productsCount.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Products in Database</div>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-lg font-semibold text-blue-900">{formatDate(lastSyncDate)}</div>
            <div className="text-sm text-blue-600">Last Sync</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className={`text-lg font-semibold ${syncAvailable ? 'text-green-900' : 'text-red-700'}`}>
              {syncsRemaining}
            </div>
            <div className={`text-sm ${syncAvailable ? 'text-green-600' : 'text-red-600'}`}>
              Syncs Remaining
            </div>
          </div>
        </div>

        {/* Sync Progress */}
        {isSyncing && (
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <div>
                <h4 className="text-sm font-medium text-blue-900">Sync in Progress</h4>
                <p className="text-sm text-blue-700">Crawling your website for product updates...</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Sync Action */}
        <div className="space-y-3">
          <button
            onClick={handleSync}
            disabled={!syncAvailable || isSyncing}
            className={`w-full py-3 px-4 text-sm font-medium rounded-md transition-colors ${
              syncAvailable && !isSyncing
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSyncing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Syncing Products...
              </div>
            ) : syncAvailable ? (
              'Sync Now'
            ) : (
              'No Syncs Remaining'
            )}
          </button>

          {!syncAvailable && (
            <p className="text-xs text-gray-500 text-center">
              Upgrade to Pro for unlimited syncs.
            </p>
          )}
        </div>

        {/* Last Sync Details */}
        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Last Sync Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div>
              <span className="text-gray-500">New Products:</span>
              <span className="ml-1 font-medium text-green-600">+12</span>
            </div>
            <div>
              <span className="text-gray-500">Updated:</span>
              <span className="ml-1 font-medium text-blue-600">47</span>
            </div>
            <div>
              <span className="text-gray-500">Removed:</span>
              <span className="ml-1 font-medium text-red-600">3</span>
            </div>
            <div>
              <span className="text-gray-500">Errors:</span>
              <span className="ml-1 font-medium text-gray-600">0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SyncStatusCard;