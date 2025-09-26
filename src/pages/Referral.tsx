import React from 'react';
import ReferralForm from '../components/ReferralForm.tsx';

const Referral: React.FC = () => {
  return (
    <div className="p-6">
      <ReferralForm onSubmit={(data) => console.log('Referral submitted:', data)} />
    </div>
  );
};

export default Referral;