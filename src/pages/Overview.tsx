import React from 'react';
import AnalyticsStats from '../components/AnalyticsStats.tsx';
import TopClickedProductsTable from '../components/TopClickedProductsTable.tsx';
import QuickStatusCard from '../components/QuickStatusCard.tsx';

const Overview: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Analytics Stats Section */}
      <AnalyticsStats />
      
      {/* Quick Status */}
      <QuickStatusCard />
      
      {/* Top Clicked Products */}
      <TopClickedProductsTable />
    </div>
  );
};

export default Overview;