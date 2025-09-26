import React, { useState } from 'react';
import ProductSyncTable from '../components/ProductSyncTable.tsx';
import SourcesTable from '../components/SourcesTable.tsx';
import Tabs from '../components/Tabs.tsx';
import SyncStatusCard from '../components/SyncStatusCard.tsx';

const KnowledgeBase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Product Sync');

  const tabs = ['Product Sync', 'Sources'];

  const handleSourceUpload = (file: File, sourceType: string) => {
    console.log('Uploading source to Knowledge Base:', file.name, 'Type:', sourceType);
    // Here you would typically send the file to your backend API
    // For now, we'll just log it
  };

  return (
    <div className="p-6 space-y-6">
      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 pt-4">
          <Tabs 
            tabs={tabs}
            activeTab={activeTab}
            onTabClick={setActiveTab}
          />
        </div>
        
        <div className="p-6">
          {activeTab === 'Product Sync' && (
            <div className="space-y-6">
              <SyncStatusCard />
              <ProductSyncTable />
            </div>
          )}
          
          {activeTab === 'Sources' && (
            <SourcesTable onSourceUpload={handleSourceUpload} />
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;