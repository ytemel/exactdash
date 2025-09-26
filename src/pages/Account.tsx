import React from 'react';
import SubscriptionPlanCard from '../components/SubscriptionPlanCard.tsx';
import SubscriptionUsageMeters from '../components/SubscriptionUsageMeters.tsx';
import BillingHistoryTable from '../components/BillingHistoryTable.tsx';
import CompanyInfoForm from '../components/CompanyInfoForm.tsx';
import TeamManagementTable from '../components/TeamManagementTable.tsx';
import ReferralCodeForm from '../components/ReferralCodeForm.tsx';

const Account: React.FC = () => {
  return (
    <div className="p-6 space-y-8">
      {/* Subscription Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Subscription & Billing</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your plan, usage, and billing</p>
        </div>
        
        <SubscriptionPlanCard
          planName="Pro"
          billingCycle="Monthly"
          renewalDate="2025-10-26"
          upgradeUrl="/upgrade"
        />
        
        <SubscriptionUsageMeters
          messagesUsed={450}
          messageLimit={500}
          syncsUsed={2}
          syncLimit={4}
          productsUsed={921}
          productLimit={1000}
        />
        
        <ReferralCodeForm onApplyCode={(code) => console.log('Applied code:', code)} />
        
        <BillingHistoryTable />
      </div>

      {/* Company Settings Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Company Settings</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your organization and team</p>
        </div>
        
        <CompanyInfoForm onSave={(data) => console.log('Company data saved:', data)} />
        
        <TeamManagementTable onRemove={(email) => console.log('Removing member:', email)} />
      </div>
    </div>
  );
};

export default Account;