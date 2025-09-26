import React, { useState } from 'react';

interface AppliedCode {
  code: string;
  description: string;
  discount: string;
  appliedDate: string;
  status: 'active' | 'expired' | 'used';
}

interface ReferralCodeFormProps {
  onApplyCode?: (code: string) => void;
  appliedCodes?: AppliedCode[];
}

const ReferralCodeForm: React.FC<ReferralCodeFormProps> = ({ onApplyCode, appliedCodes }) => {
  const [code, setCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const mockAppliedCodes: AppliedCode[] = [
    {
      code: 'WELCOME20',
      description: '20% off first month',
      discount: '$5.80',
      appliedDate: '2025-09-15',
      status: 'used'
    },
    {
      code: 'FRIEND10',
      description: '10% off for 3 months',
      discount: '$2.90/month',
      appliedDate: '2025-09-20',
      status: 'active'
    }
  ];

  const displayCodes = appliedCodes || mockAppliedCodes;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!code.trim()) {
      setFeedback({ type: 'error', message: 'Please enter a referral code' });
      return;
    }

    setIsApplying(true);
    setFeedback(null);

    // Mock API call
    setTimeout(() => {
      const mockValidCodes = ['SAVE20', 'FRIEND10', 'WELCOME', 'NEWUSER'];
      
      if (mockValidCodes.includes(code.toUpperCase())) {
        setFeedback({ 
          type: 'success', 
          message: `Referral code "${code}" applied successfully! You'll see the discount on your next bill.` 
        });
        onApplyCode?.(code);
        setCode('');
      } else {
        setFeedback({ 
          type: 'error', 
          message: 'Invalid referral code. Please check the code and try again.' 
        });
      }
      
      setIsApplying(false);

      // Clear feedback after 5 seconds
      setTimeout(() => {
        setFeedback(null);
      }, 5000);
    }, 1000);
  };

  const getStatusBadge = (status: AppliedCode['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'expired':
        return 'bg-gray-100 text-gray-700';
      case 'used':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Referral & Promo Codes</h3>
        <p className="text-sm text-gray-500 mt-1">Apply codes to get discounts on your subscription</p>
      </div>

      {/* Apply New Code Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="space-y-4">
          <div>
            <label htmlFor="referralCode" className="block text-sm font-medium text-gray-600 mb-2">
              Enter Referral Code
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                id="referralCode"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="flex-1 border border-gray-300 text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter code here..."
                disabled={isApplying}
              />
              <button
                type="submit"
                disabled={isApplying || !code.trim()}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  isApplying || !code.trim()
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isApplying ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Applying...
                  </div>
                ) : (
                  'Apply Code'
                )}
              </button>
            </div>
          </div>

          {/* Feedback Message */}
          {feedback && (
            <div className={`p-3 rounded-md text-sm ${
              feedback.type === 'success' 
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              <div className="flex items-center gap-2">
                {feedback.type === 'success' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {feedback.message}
              </div>
            </div>
          )}
        </div>
      </form>

      {/* Applied Codes History */}
      {displayCodes.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Applied Codes</h4>
          <div className="space-y-3">
            {displayCodes.map((appliedCode, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md border">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900 font-mono">
                      {appliedCode.code}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(appliedCode.status)}`}>
                      {appliedCode.status.charAt(0).toUpperCase() + appliedCode.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{appliedCode.description}</p>
                  <p className="text-xs text-gray-500">Applied on {formatDate(appliedCode.appliedDate)}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-600">
                    -{appliedCode.discount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {displayCodes.length === 0 && (
        <div className="text-center py-6 border-t border-gray-200">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <h4 className="text-sm font-medium text-gray-900">No codes applied</h4>
          <p className="text-sm text-gray-500 mt-1">Enter a referral code above to get started</p>
        </div>
      )}

      {/* Help Text */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          <strong>Tip:</strong> Share your referral link with friends to earn credits when they sign up for a paid plan. 
          Both you and your friend will receive account credits!
        </p>
      </div>
    </div>
  );
};

export default ReferralCodeForm;