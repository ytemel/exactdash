import React from 'react';

interface Column {
  label: string;
  accessor: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, any>[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
  const renderCellValue = (value: any) => {
    if (value === null || value === undefined) {
      return '-';
    }
    
    const stringValue = String(value);
    
    // Check if text is long and apply truncation
    if (stringValue.length > 30) {
      return (
        <span className="truncate max-w-[200px] block" title={stringValue}>
          {stringValue}
        </span>
      );
    }
    
    return stringValue;
  };

  return (
    <div className="border border-gray-200 rounded-md overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.accessor}
                className="p-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="p-4 text-center text-sm text-gray-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                {columns.map((column) => (
                  <td
                    key={column.accessor}
                    className="p-4 text-sm text-gray-700"
                  >
                    {renderCellValue(row[column.accessor])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;