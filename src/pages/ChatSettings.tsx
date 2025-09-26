import React, { useState } from 'react';
import Tabs from '../components/Tabs.tsx';
import BotPersonalityForm from '../components/BotPersonalityForm.tsx';
import WidgetAppearanceForm from '../components/WidgetAppearanceForm.tsx';

const ChatSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Bot Personality');
  const [showTestModal, setShowTestModal] = useState(false);

  const tabs = ['Bot Personality', 'Widget Appearance'];

  const handleTestChat = () => {
    setShowTestModal(true);
    console.log('Opening test chat modal');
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
          {activeTab === 'Bot Personality' && (
            <BotPersonalityForm />
          )}
          
          {activeTab === 'Widget Appearance' && (
            <WidgetAppearanceForm />
          )}
        </div>
      </div>

      {/* Test Assistant Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Test Assistant</h3>
              <p className="text-sm text-gray-500 mt-1">Try out your chat assistant with current settings</p>
            </div>
            <button
              onClick={handleTestChat}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Test
            </button>
          </div>
        </div>
      </div>

      {/* Mock Test Modal (for demonstration) */}
      {showTestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Test Chat Assistant</h3>
              <button
                onClick={() => setShowTestModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">AI</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      Hello! I'm your AI assistant. I'm here to help you find the perfect products. What are you looking for today?
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
                  disabled
                />
                <button
                  disabled
                  className="bg-gray-300 text-gray-500 px-4 py-2 text-sm font-medium rounded-md cursor-not-allowed"
                >
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                This is a preview. Full testing functionality coming soon.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatSettings;