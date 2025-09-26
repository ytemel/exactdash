import React, { useState, useRef } from 'react';

interface WidgetAppearanceData {
  primaryColor: string;
  textColor: string;
  backgroundColor: string;
  borderRadius: string;
  logoUrl: string | null;
  logoFile: File | null;
  theme: 'light' | 'dark' | 'branded';
  position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size: 'small' | 'medium' | 'large';
}

interface WidgetAppearanceFormProps {
  onSave?: (formData: WidgetAppearanceData) => void;
}

const WidgetAppearanceForm: React.FC<WidgetAppearanceFormProps> = ({ onSave }) => {
  const [formData, setFormData] = useState<WidgetAppearanceData>({
    primaryColor: '#2563eb',
    textColor: '#ffffff',
    backgroundColor: '#ffffff',
    borderRadius: '12',
    logoUrl: null,
    logoFile: null,
    theme: 'light',
    position: 'bottom-right',
    size: 'medium'
  });

  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const themePresets = [
    {
      id: 'light',
      name: 'Light',
      primaryColor: '#2563eb',
      textColor: '#ffffff',
      backgroundColor: '#ffffff',
      preview: 'bg-white border border-gray-200'
    },
    {
      id: 'dark',
      name: 'Dark',
      primaryColor: '#1f2937',
      textColor: '#ffffff',
      backgroundColor: '#111827',
      preview: 'bg-gray-900 border border-gray-700'
    },
    {
      id: 'branded',
      name: 'Branded',
      primaryColor: '#7c3aed',
      textColor: '#ffffff',
      backgroundColor: '#faf5ff',
      preview: 'bg-purple-50 border border-purple-200'
    }
  ];

  const handleInputChange = (field: keyof WidgetAppearanceData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleThemeChange = (theme: 'light' | 'dark' | 'branded') => {
    const preset = themePresets.find(p => p.id === theme);
    if (preset) {
      setFormData(prev => ({
        ...prev,
        theme,
        primaryColor: preset.primaryColor,
        textColor: preset.textColor,
        backgroundColor: preset.backgroundColor
      }));
    }
  };

  const handleLogoUpload = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          logoFile: file,
          logoUrl: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleLogoUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleLogoUpload(file);
    }
  };

  const handleRemoveLogo = () => {
    setFormData(prev => ({
      ...prev,
      logoFile: null,
      logoUrl: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave?.(formData);
    console.log('Widget appearance saved:', formData);
  };

  const getBorderRadiusPreview = (radius: string) => {
    const px = parseInt(radius);
    return `${px}px`;
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Widget Appearance</h3>
        <p className="text-sm text-gray-500 mt-1">Customize how your chat widget looks and feels</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Theme Presets */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-600">Theme Preset</label>
          <div className="grid grid-cols-3 gap-3">
            {themePresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleThemeChange(preset.id as 'light' | 'dark' | 'branded')}
                className={`p-3 rounded-md border-2 text-center transition-colors ${
                  formData.theme === preset.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-full h-8 rounded mb-2 ${preset.preview}`}></div>
                <span className="text-sm font-medium text-gray-700">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Colors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label htmlFor="primaryColor" className="block text-sm font-medium text-gray-600">
              Primary Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="primaryColor"
                value={formData.primaryColor}
                onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={formData.primaryColor}
                onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                className="flex-1 border border-gray-300 text-sm rounded-md px-3 py-2"
                placeholder="#2563eb"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="textColor" className="block text-sm font-medium text-gray-600">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="textColor"
                value={formData.textColor}
                onChange={(e) => handleInputChange('textColor', e.target.value)}
                className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={formData.textColor}
                onChange={(e) => handleInputChange('textColor', e.target.value)}
                className="flex-1 border border-gray-300 text-sm rounded-md px-3 py-2"
                placeholder="#ffffff"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="backgroundColor" className="block text-sm font-medium text-gray-600">
              Background Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="backgroundColor"
                value={formData.backgroundColor}
                onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={formData.backgroundColor}
                onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                className="flex-1 border border-gray-300 text-sm rounded-md px-3 py-2"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>

        {/* Border Radius */}
        <div className="space-y-2">
          <label htmlFor="borderRadius" className="block text-sm font-medium text-gray-600">
            Border Radius: {getBorderRadiusPreview(formData.borderRadius)}
          </label>
          <input
            type="range"
            id="borderRadius"
            min="0"
            max="24"
            value={formData.borderRadius}
            onChange={(e) => handleInputChange('borderRadius', e.target.value)}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Square</span>
            <span>Rounded</span>
          </div>
        </div>

        {/* Logo Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-600">Widget Logo</label>
          
          {formData.logoUrl && (
            <div className="mb-4">
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-md border">
                <img
                  src={formData.logoUrl}
                  alt="Widget logo preview"
                  className="w-12 h-12 object-contain bg-white rounded border"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {formData.logoFile?.name || 'Widget logo'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formData.logoFile?.size ? `${Math.round(formData.logoFile.size / 1024)} KB` : 'Ready to use'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          <div
            className={`border-2 border-dashed rounded-md p-4 text-center transition-colors ${
              isDragOver 
                ? 'border-blue-400 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <svg
              className="mx-auto h-8 w-8 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-sm text-gray-600 mt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Upload logo
              </button>
              <span> or drag and drop</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 1MB</p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>

        {/* Widget Position & Size */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="position" className="block text-sm font-medium text-gray-600">
              Position
            </label>
            <select
              id="position"
              value={formData.position}
              onChange={(e) => handleInputChange('position', e.target.value)}
              className="w-full border border-gray-300 text-sm rounded-md px-3 py-2"
            >
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-right">Top Right</option>
              <option value="top-left">Top Left</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="size" className="block text-sm font-medium text-gray-600">
              Size
            </label>
            <select
              id="size"
              value={formData.size}
              onChange={(e) => handleInputChange('size', e.target.value)}
              className="w-full border border-gray-300 text-sm rounded-md px-3 py-2"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>

        {/* Preview */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-600">Preview</label>
          <div className="p-4 bg-gray-100 rounded-md">
            <div
              className="inline-flex items-center gap-3 px-4 py-3 rounded-md shadow-sm"
              style={{
                backgroundColor: formData.backgroundColor,
                borderRadius: getBorderRadiusPreview(formData.borderRadius),
                border: `2px solid ${formData.primaryColor}`
              }}
            >
              {formData.logoUrl && (
                <img
                  src={formData.logoUrl}
                  alt="Preview logo"
                  className="w-6 h-6 object-contain"
                />
              )}
              <div
                className="text-sm font-medium"
                style={{ color: formData.primaryColor }}
              >
                Chat with us
              </div>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  backgroundColor: formData.primaryColor,
                  color: formData.textColor
                }}
              >
                💬
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm font-medium rounded-md transition-colors"
          >
            Save Appearance
          </button>
        </div>
      </form>
    </div>
  );
};

export default WidgetAppearanceForm;