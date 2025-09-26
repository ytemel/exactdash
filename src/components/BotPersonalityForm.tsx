import React, { useState } from 'react';

interface BotPersonalityFormProps {
  onSave?: (formData: BotPersonalityData) => void;
}

interface BotPersonalityData {
  tone: string;
  assistantName: string;
  customInstructions: string;
  hideOutOfStock: boolean;
}

const BotPersonalityForm: React.FC<BotPersonalityFormProps> = ({ onSave }) => {
  const [formData, setFormData] = useState<BotPersonalityData>({
    tone: '',
    assistantName: 'Exact Assistant',
    customInstructions: '',
    hideOutOfStock: true,
  });

  const toneOptions = [
    { value: '', label: 'Select tone...' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'professional', label: 'Professional' },
    { value: 'informal', label: 'Informal' },
  ];

  const handleInputChange = (field: keyof BotPersonalityData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave?.(formData);
    console.log('Bot personality settings saved:', formData);
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Bot Personality</h3>
        <p className="text-sm text-gray-500 mt-1">Customize your AI assistant's tone and behavior</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Tone Selector */}
        <div className="mb-4">
          <label htmlFor="tone" className="block text-sm text-gray-600 mb-1">
            Assistant Tone
          </label>
          <select
            id="tone"
            value={formData.tone}
            onChange={(e) => handleInputChange('tone', e.target.value)}
            className="w-full text-sm text-gray-700 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          >
            {toneOptions.map((option) => (
              <option key={option.value} value={option.value} disabled={option.value === ''}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Assistant Name */}
        <div className="mb-4">
          <label htmlFor="assistantName" className="block text-sm text-gray-600 mb-1">
            Assistant Name
          </label>
          <input
            type="text"
            id="assistantName"
            value={formData.assistantName}
            onChange={(e) => handleInputChange('assistantName', e.target.value)}
            placeholder="e.g. Alex, Ava, GuideBot…"
            className="w-full text-sm text-gray-700 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Custom Instructions */}
        <div className="mb-4">
          <label htmlFor="customInstructions" className="block text-sm text-gray-600 mb-1">
            Custom Instructions
          </label>
          <textarea
            id="customInstructions"
            value={formData.customInstructions}
            onChange={(e) => handleInputChange('customInstructions', e.target.value)}
            placeholder="Add custom intro or guidance message…"
            rows={4}
            className="w-full text-sm text-gray-700 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            Provide specific instructions for how your assistant should behave or respond
          </p>
        </div>

        {/* Out-of-Stock Toggle */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <label htmlFor="hideOutOfStock" className="block text-sm text-gray-600">
                Don't recommend out-of-stock products
              </label>
              <p className="text-xs text-gray-500 mt-1">
                When enabled, the assistant will avoid suggesting unavailable items
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleInputChange('hideOutOfStock', !formData.hideOutOfStock)}
              className={`relative inline-flex items-center h-6 rounded-full w-11 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${
                formData.hideOutOfStock ? 'bg-blue-500' : 'bg-gray-300'
              }`}
              role="switch"
              aria-checked={formData.hideOutOfStock}
              aria-labelledby="hideOutOfStock"
            >
              <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                  formData.hideOutOfStock ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save Settings
          </button>
        </div>
      </form>

      {/* Preview Section */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Preview</h4>
        <div className="bg-gray-50 rounded-md p-4">
          <div className="text-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {formData.assistantName ? formData.assistantName.charAt(0).toUpperCase() : 'E'}
                </span>
              </div>
              <span className="font-medium text-gray-900">
                {formData.assistantName || 'Assistant'}
              </span>
            </div>
            <div className="text-gray-700 bg-white rounded-md p-3 ml-8">
              {formData.customInstructions || 
                `Hello! I'm ${formData.assistantName || 'your assistant'}, and I'm here to help you find exactly what you're looking for. How can I assist you today?`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BotPersonalityForm;