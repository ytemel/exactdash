import React from 'react';

interface SyncLogEntry {
  date: string;
  duration: string;
  status: "success" | "partial" | "failed";
  productsCrawled: number;
  changes: {
    new: number;
    removed: number;
    updated: number;
  };
  errors: number;
}

interface ProductSyncTableProps {
  syncLogs?: SyncLogEntry[];
}

const ProductSyncTable: React.FC<ProductSyncTableProps> = ({ syncLogs }) => {
  // Mock data for sync logs
  const mockSyncLogs: SyncLogEntry[] = [
    {
      date: '2025-09-26 14:30:15',
      duration: '2m 15s',
      status: 'success',
      productsCrawled: 1247,
      changes: { new: 23, removed: 5, updated: 67 },
      errors: 0
    },
    {
      date: '2025-09-26 10:15:42',
      duration: '3m 45s',
      status: 'partial',
      productsCrawled: 1156,
      changes: { new: 18, removed: 2, updated: 43 },
      errors: 12
    },
    {
      date: '2025-09-26 06:00:08',
      duration: '1m 58s',
      status: 'success',
      productsCrawled: 1189,
      changes: { new: 31, removed: 8, updated: 52 },
      errors: 0
    },
    {
      date: '2025-09-25 22:45:33',
      duration: '4m 22s',
      status: 'failed',
      productsCrawled: 342,
      changes: { new: 0, removed: 0, updated: 0 },
      errors: 45
    },
    {
      date: '2025-09-25 18:30:19',
      duration: '2m 41s',
      status: 'success',
      productsCrawled: 1203,
      changes: { new: 15, removed: 3, updated: 38 },
      errors: 0
    },
    {
      date: '2025-09-25 14:15:07',
      duration: '3m 12s',
      status: 'partial',
      productsCrawled: 987,
      changes: { new: 12, removed: 1, updated: 29 },
      errors: 8
    }
  ];

  const displayLogs = syncLogs || mockSyncLogs;

  const getStatusBadge = (status: SyncLogEntry['status']) => {
    const baseClasses = "inline-flex px-2 py-1 text-xs font-medium rounded-full";
    
    switch (status) {
      case 'success':
        return `${baseClasses} bg-green-100 text-green-700`;
      case 'partial':
        return `${baseClasses} bg-yellow-100 text-yellow-700`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-700`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-700`;
    }
  };

  const formatChanges = (changes: SyncLogEntry['changes']) => {
    const { new: newCount, removed, updated } = changes;
    const parts = [];
    
    if (newCount > 0) parts.push(`+${newCount} new`);
    if (removed > 0) parts.push(`-${removed} removed`);
    if (updated > 0) parts.push(`${updated} updated`);
    
    return parts.length > 0 ? parts.join(', ') : 'No changes';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-md shadow-sm p-6 border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Product Sync Logs</h3>
        <p className="text-sm text-gray-500 mt-1">Recent Crawl4AI synchronization activity</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                Products Crawled
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Changes Detected
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                Errors
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayLogs.map((log, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-700">
                    {formatDate(log.date)}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-700">
                    {log.duration}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={getStatusBadge(log.status)}>
                    {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-right">
                  <div className="text-sm font-medium text-gray-700">
                    {log.productsCrawled.toLocaleString()}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-700">
                    {formatChanges(log.changes)}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-center">
                  <div className={`text-sm font-medium ${
                    log.errors > 0 ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {log.errors}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {displayLogs.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <div>
            Showing {displayLogs.length} recent sync operations
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Success</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span>Partial</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Failed</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSyncTable;