import React, { useState } from 'react';
import StatCard from './StatCard.tsx';
import Tabs from './Tabs.tsx';

type TimeRange = 'Daily' | 'Weekly' | 'Monthly';

interface MockData {
  totalUniqueChats: string;
  totalMessages: string;
  topClickedProduct: string;
  chatToPdpNumber: string;
  chartData: Array<{ period: string; value: number }>;
}

const AnalyticsStats: React.FC = () => {
  const [activeTimeRange, setActiveTimeRange] = useState<TimeRange>('Daily');

  // Mock data for different time ranges
  const mockData: Record<TimeRange, MockData> = {
    Daily: {
      totalUniqueChats: '324',
      totalMessages: '1,847',
      topClickedProduct: 'Wireless Headphones',
      chatToPdpNumber: '89',
      chartData: [
        { period: '00:00', value: 15 },
        { period: '04:00', value: 8 },
        { period: '08:00', value: 45 },
        { period: '12:00', value: 67 },
        { period: '16:00', value: 82 },
        { period: '20:00', value: 54 },
      ]
    },
    Weekly: {
      totalUniqueChats: '2,156',
      totalMessages: '12,847',
      topClickedProduct: 'Smart Watch Pro',
      chatToPdpNumber: '542',
      chartData: [
        { period: 'Mon', value: 245 },
        { period: 'Tue', value: 287 },
        { period: 'Wed', value: 324 },
        { period: 'Thu', value: 398 },
        { period: 'Fri', value: 456 },
        { period: 'Sat', value: 298 },
        { period: 'Sun', value: 188 },
      ]
    },
    Monthly: {
      totalUniqueChats: '8,934',
      totalMessages: '52,341',
      topClickedProduct: 'Gaming Laptop',
      chatToPdpNumber: '2,187',
      chartData: [
        { period: 'Week 1', value: 1200 },
        { period: 'Week 2', value: 1456 },
        { period: 'Week 3', value: 1789 },
        { period: 'Week 4', value: 1923 },
      ]
    }
  };

  const currentData = mockData[activeTimeRange];
  const maxValue = Math.max(...currentData.chartData.map(d => d.value));

  const timeRangeTabs = ['Daily', 'Weekly', 'Monthly'];

  return (
    <div className="space-y-6">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Unique Chats"
          value={currentData.totalUniqueChats}
          icon="👥"
        />
        
        <StatCard
          title="Total Messages"
          value={currentData.totalMessages}
          icon="💬"
        />
        
        <StatCard
          title="Top Clicked Product"
          value={currentData.topClickedProduct}
          icon="🔥"
        />
        
        <StatCard
          title="Chat-to-PDP Number"
          value={currentData.chatToPdpNumber}
          icon="🔗"
        />
      </div>

      {/* Engagement Chart Section */}
      <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">Engagement Over Time</h3>
          
          <div className="flex">
            <Tabs 
              tabs={timeRangeTabs}
              activeTab={activeTimeRange}
              onTabClick={(tab) => setActiveTimeRange(tab as TimeRange)}
            />
          </div>
        </div>

        {/* Mock Chart Area */}
        <div className="relative">
          {/* Y-axis label */}
          <div className="absolute left-0 top-0 -rotate-90 origin-left text-sm text-gray-500 mt-20">
            Engagement Count
          </div>
          
          {/* Chart container */}
          <div className="ml-12 mr-4">
            {/* Y-axis values */}
            <div className="flex flex-col justify-between absolute left-0 h-64 text-xs text-gray-500 -ml-8">
              <span>{maxValue}</span>
              <span>{Math.round(maxValue * 0.75)}</span>
              <span>{Math.round(maxValue * 0.5)}</span>
              <span>{Math.round(maxValue * 0.25)}</span>
              <span>0</span>
            </div>
            
            {/* Chart bars */}
            <div className="flex items-end justify-between h-64 border-l border-b border-gray-200">
              {currentData.chartData.map((dataPoint, index) => (
                <div key={index} className="flex flex-col items-center flex-1 mx-1">
                  {/* Bar */}
                  <div 
                    className="bg-blue-500 hover:bg-blue-600 transition-colors w-full rounded-t cursor-pointer relative group"
                    style={{ 
                      height: `${(dataPoint.value / maxValue) * 100}%`,
                      minHeight: '4px'
                    }}
                  >
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {dataPoint.value} engagements
                    </div>
                  </div>
                  
                  {/* X-axis label */}
                  <div className="text-xs text-gray-500 mt-2 text-center">
                    {dataPoint.period}
                  </div>
                </div>
              ))}
            </div>
            
            {/* X-axis label */}
            <div className="text-center text-sm text-gray-500 mt-4">
              Time Period ({activeTimeRange.toLowerCase()})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsStats;