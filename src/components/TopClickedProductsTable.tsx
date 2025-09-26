import React from 'react';

interface Product {
  rank: number;
  name: string;
  clicks: number;
  lastClickedAt: string;
}

interface TopClickedProductsTableProps {
  products?: Product[];
}

const TopClickedProductsTable: React.FC<TopClickedProductsTableProps> = ({ products }) => {
  // Mock data - top 10 clicked products
  const mockProducts: Product[] = [
    { rank: 1, name: 'Wireless Noise-Cancelling Headphones', clicks: 2847, lastClickedAt: '2 minutes ago' },
    { rank: 2, name: 'Smart Fitness Watch Pro', clicks: 2156, lastClickedAt: '5 minutes ago' },
    { rank: 3, name: 'Gaming Mechanical Keyboard RGB', clicks: 1923, lastClickedAt: '12 minutes ago' },
    { rank: 4, name: 'Ultra-Wide 4K Monitor 34 inch', clicks: 1756, lastClickedAt: '18 minutes ago' },
    { rank: 5, name: 'Bluetooth Portable Speaker', clicks: 1489, lastClickedAt: '25 minutes ago' },
    { rank: 6, name: 'Wireless Mouse Ergonomic Design', clicks: 1234, lastClickedAt: '32 minutes ago' },
    { rank: 7, name: 'USB-C Hub Multi-Port Adapter', clicks: 1087, lastClickedAt: '45 minutes ago' },
    { rank: 8, name: 'LED Desk Lamp with Wireless Charging', clicks: 956, lastClickedAt: '1 hour ago' },
    { rank: 9, name: 'Laptop Stand Adjustable Aluminum', clicks: 823, lastClickedAt: '1.5 hours ago' },
    { rank: 10, name: 'Phone Case Clear Protective Cover', clicks: 687, lastClickedAt: '2 hours ago' },
  ];

  const displayProducts = products || mockProducts;

  const formatClicks = (clicks: number): string => {
    if (clicks >= 1000) {
      return `${(clicks / 1000).toFixed(1)}k`;
    }
    return clicks.toString();
  };

  const truncateProductName = (name: string, maxLength: number = 35): string => {
    if (name.length <= maxLength) return name;
    return `${name.substring(0, maxLength)}...`;
  };

  return (
    <div className="bg-white rounded-md shadow-sm w-full overflow-x-auto border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Top 10 Clicked Products</h3>
      </div>
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Product Name
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                Clicks
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Last Clicked At
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayProducts.map((product) => (
              <tr key={product.rank} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span 
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                      product.rank <= 3 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {product.rank}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 truncate" title={product.name}>
                    {truncateProductName(product.name)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="text-sm font-medium text-gray-700">
                    {formatClicks(product.clicks)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-700">
                    {product.lastClickedAt}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopClickedProductsTable;