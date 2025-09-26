import React from 'react';

interface SubscriptionPlanCardProps {
  planName: "Starter" | "Pro" | "Advanced";
  billingCycle: "Monthly" | "Yearly";
  renewalDate: string; // e.g., "2025-10-01"
  upgradeUrl?: string;
}

const SubscriptionPlanCard: React.FC<SubscriptionPlanCardProps> = ({
  planName,
  billingCycle,
  renewalDate,
  upgradeUrl
}) => {
  const formatRenewalDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPlanBadgeColor = (plan: string): string => {
    switch (plan) {
      case 'Starter':
        return 'bg-gray-100 text-gray-700';
      case 'Pro':
        return 'bg-blue-100 text-blue-700';
      case 'Advanced':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleUpgradeClick = () => {
    if (upgradeUrl) {
      // In a real app, this would navigate to the upgrade URL
      console.log('Navigate to:', upgradeUrl);
    }
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Plan Title with Badge */}
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">
              Current Plan: {planName}
            </h3>
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getPlanBadgeColor(planName)}`}>
              {planName}
            </span>
          </div>

          {/* Billing Info */}
          <div className="flex items-center gap-2 mb-4">
            <p className="text-sm text-gray-600">
              Billed {billingCycle} • Renews on {formatRenewalDate(renewalDate)}
            </p>
            
            {/* Yearly Discount Badge (only show for Monthly billing) */}
            {billingCycle === 'Monthly' && (
              <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                Yearly (10% off)
              </span>
            )}
          </div>

          {/* Plan Features/Benefits */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                {planName === 'Starter' && 'Up to 1,000 monthly searches'}
                {planName === 'Pro' && 'Up to 10,000 monthly searches'}
                {planName === 'Advanced' && 'Unlimited monthly searches'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                {planName === 'Starter' && 'Basic chat assistant'}
                {planName === 'Pro' && 'Advanced chat assistant'}
                {planName === 'Advanced' && 'Premium chat assistant + analytics'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                {planName === 'Starter' && 'Email support'}
                {planName === 'Pro' && 'Priority email support'}
                {planName === 'Advanced' && '24/7 phone & email support'}
              </span>
            </div>
          </div>
        </div>

        {/* Upgrade Button */}
        {upgradeUrl && (
          <div className="ml-4">
            <button
              onClick={handleUpgradeClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Upgrade Plan
            </button>
          </div>
        )}
      </div>

      {/* Additional Info Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-500">
            Plan pricing: {billingCycle === 'Monthly' ? 
              (planName === 'Starter' ? '$9' : planName === 'Pro' ? '$29' : '$79') :
              (planName === 'Starter' ? '$7.20' : planName === 'Pro' ? '$23.20' : '$63.20')
            }/{billingCycle.toLowerCase().slice(0, -2)}
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View billing history
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlanCard;