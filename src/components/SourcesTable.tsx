import React, { useState } from 'react';
import UploadSourceModal from './UploadSourceModal.tsx';

interface Source {
  status: "active" | "error";
  name: string;
  createdAt: string;
  lastRefresh: string;
  format: "PDF" | "Link" | "Sitemap" | "Feed" | "Text";
}

interface SourcesTableProps {
  sources?: Source[];
  onSourceUpload?: (file: File, sourceType: string) => void;
}

const SourcesTable: React.FC<SourcesTableProps> = ({ sources, onSourceUpload }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  // Mock data for sources
  const mockSources: Source[] = [
    {
      status: "active",
      name: "Product Catalog - Electronics.pdf",
      createdAt: "2025-09-20",
      lastRefresh: "2025-09-26 14:30",
      format: "PDF"
    },
    {
      status: "active", 
      name: "https://store.example.com/api/products",
      createdAt: "2025-09-18",
      lastRefresh: "2025-09-26 10:15",
      format: "Link"
    }

  ];

  const displaySources = sources || mockSources;

  const getStatusIndicator = (status: Source['status']) => {
    return (
      <div className="flex items-center">
        <div 
          className={`w-2 h-2 rounded-full ${
            status === 'active' ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
      </div>
    );
  };

  const truncateName = (name: string, maxLength: number = 50): string => {
    if (name.length <= maxLength) return name;
    
    // Special handling for URLs
    if (name.startsWith('http')) {
      const url = new URL(name);
      const domain = url.hostname;
      const path = url.pathname;
      
      if (domain.length + path.length <= maxLength - 3) {
        return name;
      }
      
      return `${domain}${path.substring(0, maxLength - domain.length - 6)}...`;
    }
    
    // For files, keep extension visible
    const lastDot = name.lastIndexOf('.');
    if (lastDot > 0 && lastDot > maxLength - 10) {
      const extension = name.substring(lastDot);
      const nameWithoutExt = name.substring(0, lastDot);
      return `${nameWithoutExt.substring(0, maxLength - extension.length - 3)}...${extension}`;
    }
    
    return `${name.substring(0, maxLength - 3)}...`;
  };

  const getFormatBadge = (format: Source['format']) => {
    const baseClasses = "inline-flex px-2 py-1 text-xs font-medium rounded";
    
    const formatColors = {
      PDF: "bg-red-100 text-red-700",
      Link: "bg-blue-100 text-blue-700", 
      Sitemap: "bg-purple-100 text-purple-700",
      Feed: "bg-orange-100 text-orange-700",
      Text: "bg-gray-100 text-gray-700"
    };
    
    return `${baseClasses} ${formatColors[format]}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSourceUpload = (file: File, sourceType: string) => {
    onSourceUpload?.(file, sourceType);
    console.log('Uploading source:', file.name, 'Type:', sourceType);
  };

  return (
    <div className="bg-white rounded-md shadow-sm p-6 border border-gray-200">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Training Sources</h3>
            <p className="text-sm text-gray-500 mt-1">Content sources used to train your AI assistant</p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload Source
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Created At
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Last Refresh
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Format
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displaySources.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
                  No sources configured yet
                </td>
              </tr>
            ) : (
              displaySources.map((source, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap">
                    {getStatusIndicator(source.status)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-700" title={source.name}>
                      {truncateName(source.name)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">
                      {formatDate(source.createdAt)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">
                      {formatDateTime(source.lastRefresh)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={getFormatBadge(source.format)}>
                      {source.format}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {displaySources.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <div>
            {displaySources.filter(s => s.status === 'active').length} active, {' '}
            {displaySources.filter(s => s.status === 'error').length} with errors
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Active</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Error</span>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      <UploadSourceModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleSourceUpload}
      />
    </div>
  );
};

export default SourcesTable;