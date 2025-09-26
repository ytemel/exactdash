import React from 'react';

interface TeamMember {
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
}

interface TeamManagementTableProps {
  team?: TeamMember[];
  onRemove?: (email: string) => void;
}

const TeamManagementTable: React.FC<TeamManagementTableProps> = ({ 
  team, 
  onRemove 
}) => {
  const mockTeam: TeamMember[] = [
    {
      name: 'John Doe',
      email: 'john.doe@glowgear.com',
      role: 'Admin'
    },
    {
      name: 'Sarah Wilson',
      email: 'sarah.wilson@glowgear.com',
      role: 'Editor'
    },
    {
      name: 'Mike Chen',
      email: 'mike.chen@glowgear.com',
      role: 'Editor'
    },
    {
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@glowgear.com',
      role: 'Viewer'
    },
    {
      name: 'Alex Thompson',
      email: 'alex.thompson@glowgear.com',
      role: 'Viewer'
    }
  ];

  const displayTeam = team || mockTeam;

  const getRoleBadgeColor = (role: TeamMember['role']): string => {
    switch (role) {
      case 'Admin':
        return 'bg-purple-100 text-purple-700';
      case 'Editor':
        return 'bg-blue-100 text-blue-700';
      case 'Viewer':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleRemove = (email: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name} from your team?`)) {
      onRemove?.(email);
      console.log('Removing team member:', email);
    }
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 overflow-x-auto">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
        <p className="text-sm text-gray-500 mt-1">Manage your team members and their access levels</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Role
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayTeam.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-gray-500">
                  No team members found
                </td>
              </tr>
            ) : (
              displayTeam.map((member, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {member.name}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">
                      {member.email}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleBadgeColor(member.role)}`}>
                      {member.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-right">
                    <button
                      onClick={() => handleRemove(member.email, member.name)}
                      className="text-red-600 hover:underline text-sm font-medium"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      {displayTeam.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-500">
              {displayTeam.length} team member{displayTeam.length !== 1 ? 's' : ''}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayTeam.filter(m => m.role === 'Admin').length} Admin{displayTeam.filter(m => m.role === 'Admin').length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayTeam.filter(m => m.role === 'Editor').length} Editor{displayTeam.filter(m => m.role === 'Editor').length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                <span className="text-gray-600">
                  {displayTeam.filter(m => m.role === 'Viewer').length} Viewer{displayTeam.filter(m => m.role === 'Viewer').length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagementTable;