import React from 'react';

interface BillingRecord {
  date: string;
  amount: string;
  method: string;
  status: "paid" | "failed" | "pending";
  receiptUrl?: string;
}

interface BillingHistoryTableProps {
  billingHistory?: BillingRecord[];
}

const BillingHistoryTable: React.FC<BillingHistoryTableProps> = ({ billingHistory }) => {
  // Mock billing history data
  const mockBillingHistory: BillingRecord[] = [
    {
      date: '2025-09-26',
      amount: '$29.00',
      method: 'Visa •••• 1234',
      status: 'paid',
      receiptUrl: '/receipts/2025-09-26.pdf'
    },
    {
      date: '2025-08-26',
      amount: '$29.00',
      method: 'Visa •••• 1234',
      status: 'paid',
      receiptUrl: '/receipts/2025-08-26.pdf'
    },
    {
      date: '2025-07-26',
      amount: '$29.00',
      method: 'Visa •••• 1234',
      status: 'failed'
    },
    {
      date: '2025-06-26',
      amount: '$29.00',
      method: 'Mastercard •••• 5678',
      status: 'paid',
      receiptUrl: '/receipts/2025-06-26.pdf'
    },
    {
      date: '2025-05-26',
      amount: '$29.00',
      method: 'Visa •••• 1234',
      status: 'paid',
      receiptUrl: '/receipts/2025-05-26.pdf'
    },
    {
      date: '2025-04-26',
      amount: '$29.00',
      method: 'PayPal •••• john@example.com',
      status: 'pending'
    }
  ];

  const displayHistory = billingHistory || mockBillingHistory;

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: BillingRecord['status']) => {
    const baseClasses = "inline-flex px-2 py-1 text-xs font-medium rounded-full";
    
    switch (status) {
      case 'paid':
        return `${baseClasses} bg-green-100 text-green-700`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-700`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-700`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-700`;
    }
  };

  const handleReceiptDownload = (receiptUrl: string) => {
    // In a real app, this would initiate the download
    console.log('Downloading receipt:', receiptUrl);
    // window.open(receiptUrl, '_blank');
  };

  const getPaymentMethodIcon = (method: string): string => {
    if (method.toLowerCase().includes('visa')) return '💳';
    if (method.toLowerCase().includes('mastercard')) return '💳';
    if (method.toLowerCase().includes('paypal')) return '🅿️';
    if (method.toLowerCase().includes('amex')) return '💳';
    return '💳';
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 overflow-x-auto">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Billing History</h3>
        <p className="text-sm text-gray-500 mt-1">Your payment history and receipts</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Invoice Date
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Payment Method
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                Receipt
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayHistory.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
                  No billing history available
                </td>
              </tr>
            ) : (
              displayHistory.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatDate(record.date)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      {record.amount}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{getPaymentMethodIcon(record.method)}</span>
                      <span className="text-sm text-gray-700">{record.method}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-right">
                    <span className={getStatusBadge(record.status)}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    {record.receiptUrl ? (
                      <button
                        onClick={() => handleReceiptDownload(record.receiptUrl!)}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                      >
                        <svg 
                          className="w-4 h-4" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                          />
                        </svg>
                        Download
                      </button>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      {displayHistory.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-500">
              Showing {displayHistory.length} billing records
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayHistory.filter(r => r.status === 'paid').length} Paid
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayHistory.filter(r => r.status === 'failed').length} Failed
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayHistory.filter(r => r.status === 'pending').length} Pending
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingHistoryTable;