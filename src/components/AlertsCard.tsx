import React from 'react';

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'error';
  title: string;
  message: string;
  actionText?: string;
  actionUrl?: string;
}

interface AlertsCardProps {
  alerts?: Alert[];
  onDismiss?: (alertId: string) => void;
  onAction?: (actionUrl: string) => void;
}

const AlertsCard: React.FC<AlertsCardProps> = ({ alerts, onDismiss, onAction }) => {
  const mockAlerts: Alert[] = [
    {
      id: 'usage-warning',
      type: 'warning',
      title: 'Usage Limit Warning',
      message: "You've reached 84% of your message limit for this month.",
      actionText: 'Upgrade Plan',
      actionUrl: '/account'
    },
    {
      id: 'sync-unavailable',
      type: 'info',
      title: 'Sync Unavailable',
      message: 'Next sync available in 3 days. Upgrade to Pro for unlimited syncs.',
      actionText: 'Upgrade to Pro',
      actionUrl: '/account'
    },
    {
      id: 'product-limit',
      type: 'warning',
      title: 'Storage Nearly Full',
      message: 'You have 79 products remaining in your database (92% full).',
      actionText: 'Manage Products',
      actionUrl: '/knowledge-base'
    }
  ];

  const displayAlerts = alerts || mockAlerts;

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return (
          <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        );
      case 'error':
        return (
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'info':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getAlertColors = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          title: 'text-yellow-800',
          message: 'text-yellow-700',
          button: 'bg-yellow-600 hover:bg-yellow-700 text-white'
        };
      case 'error':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          title: 'text-red-800',
          message: 'text-red-700',
          button: 'bg-red-600 hover:bg-red-700 text-white'
        };
      case 'info':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          title: 'text-blue-800',
          message: 'text-blue-700',
          button: 'bg-blue-600 hover:bg-blue-700 text-white'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          title: 'text-gray-800',
          message: 'text-gray-700',
          button: 'bg-gray-600 hover:bg-gray-700 text-white'
        };
    }
  };

  const handleAction = (actionUrl: string) => {
    onAction?.(actionUrl);
    console.log('Navigating to:', actionUrl);
  };

  const handleDismiss = (alertId: string) => {
    onDismiss?.(alertId);
    console.log('Dismissing alert:', alertId);
  };

  if (displayAlerts.length === 0) {
    return (
      <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-gray-900">All Clear!</h3>
          <p className="text-sm text-gray-500 mt-1">No alerts or warnings at this time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h3>
        <p className="text-sm text-gray-500 mt-1">Important updates and warnings</p>
      </div>

      <div className="space-y-4">
        {displayAlerts.map((alert) => {
          const colors = getAlertColors(alert.type);
          
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-md border ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-medium ${colors.title}`}>
                    {alert.title}
                  </h4>
                  <p className={`text-sm mt-1 ${colors.message}`}>
                    {alert.message}
                  </p>
                  
                  {alert.actionText && alert.actionUrl && (
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => handleAction(alert.actionUrl!)}
                        className={`text-xs font-medium px-3 py-1 rounded-md transition-colors ${colors.button}`}
                      >
                        {alert.actionText}
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleDismiss(alert.id)}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {displayAlerts.length} active alert{displayAlerts.length !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-gray-600 text-xs">
                {displayAlerts.filter(a => a.type === 'error').length} Error{displayAlerts.filter(a => a.type === 'error').length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600 text-xs">
                {displayAlerts.filter(a => a.type === 'warning').length} Warning{displayAlerts.filter(a => a.type === 'warning').length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600 text-xs">
                {displayAlerts.filter(a => a.type === 'info').length} Info
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsCard;