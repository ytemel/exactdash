import React, { useState } from 'react';

interface ReferralFormData {
  email: string;
  companyUrl: string;
}

interface ReferralFormProps {
  onSubmit?: (formData: ReferralFormData) => void;
}

const ReferralForm: React.FC<ReferralFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<ReferralFormData>({
    email: '',
    companyUrl: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof ReferralFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.companyUrl) {
      return;
    }

    setIsSubmitting(true);

    // Mock API call delay
    setTimeout(() => {
      onSubmit?.(formData);
      console.log('Referral sent:', formData);
      setIsSubmitted(true);
      setIsSubmitting(false);
      
      // Reset form after successful submission
      setFormData({
        email: '',
        companyUrl: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1000);
  };

  const isFormValid = formData.email && formData.companyUrl;

  if (isSubmitted) {
    return (
      <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 max-w-md">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Invitation Sent!</h3>
            <p className="text-sm text-gray-600 mt-1">
              Your referral has been sent successfully. They'll receive an email invitation to try Exact.
            </p>
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Send Another Referral
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 max-w-md">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Refer a Friend</h3>
        <p className="text-sm text-gray-500 mt-1">
          Help a friend discover the power of AI-driven product search
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Friend's Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-2">
            Friend's Email
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full border border-gray-300 text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="friend@example.com"
            required
          />
        </div>

        {/* Company URL */}
        <div>
          <label htmlFor="companyUrl" className="block text-sm font-medium text-gray-600 mb-2">
            Company URL
          </label>
          <input
            type="url"
            id="companyUrl"
            value={formData.companyUrl}
            onChange={(e) => handleInputChange('companyUrl', e.target.value)}
            className="w-full border border-gray-300 text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="https://theircompany.com"
            required
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className={`w-full text-white px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              isFormValid && !isSubmitting
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Sending...
              </div>
            ) : (
              'Send Invitation'
            )}
          </button>
        </div>
      </form>

      {/* Help Text */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Your friend will receive an email invitation to try Exact. You'll both receive credits when they sign up for a paid plan.
        </p>
      </div>
    </div>
  );
};

export default ReferralForm;