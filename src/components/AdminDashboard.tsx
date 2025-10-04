import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings,
  Plus,
  Edit,
  Trash2,
  Shield,
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

interface AdminDashboardProps {
  user: any;
  company: any;
  onNavigate?: (screen: string) => void;
}

// Mock data for admin dashboard
const mockTeamMembers = [
  { 
    id: '1', 
    name: 'Sarah Manager', 
    email: 'manager@company.com', 
    role: 'manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
    status: 'active',
    lastActive: '2024-10-04'
  },
  { 
    id: '2', 
    name: 'Mike Employee', 
    email: 'employee@company.com', 
    role: 'employee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=employee',
    status: 'active',
    lastActive: '2024-10-04'
  },
  { 
    id: '3', 
    name: 'John Designer', 
    email: 'john@company.com', 
    role: 'employee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    status: 'active',
    lastActive: '2024-10-03'
  }
];

const mockApprovalRules = [
  {
    id: '1',
    name: 'Standard Approval',
    description: 'Expenses under $500 require manager approval',
    conditions: 'Amount ≤ $500',
    approvers: ['Manager'],
    isDefault: true
  },
  {
    id: '2',
    name: 'High Value Approval',
    description: 'Expenses over $500 require manager + admin approval',
    conditions: 'Amount > $500',
    approvers: ['Manager', 'Admin'],
    isDefault: false
  }
];

const mockStats = {
  totalUsers: 15,
  activeUsers: 12,
  totalExpenses: 247,
  pendingApprovals: 8,
  monthlySpend: 12567.89,
  avgProcessingTime: 1.2
};

export function AdminDashboard({ user, company, onNavigate }: AdminDashboardProps) {
  const [teamMembers] = useState(mockTeamMembers);
  const [approvalRules] = useState(mockApprovalRules);
  const [activeTab, setActiveTab] = useState('overview');

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      admin: { color: 'bg-[#EF4444]', text: 'Admin' },
      manager: { color: 'bg-[#FACC15]', text: 'Manager' },
      employee: { color: 'bg-[#22C55E]', text: 'Employee' }
    };
    
    const config = roleConfig[role] || roleConfig.employee;
    
    return (
      <Badge className={`${config.color} text-white hover:${config.color}`}>
        {config.text}
      </Badge>
    );
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">{mockStats.totalUsers}</p>
                <p className="text-sm text-[#4B5563]">Total Users</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#22C55E]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">${mockStats.monthlySpend.toLocaleString()}</p>
                <p className="text-sm text-[#4B5563]">Monthly Spend</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#FACC15]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#FACC15]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">{mockStats.totalExpenses}</p>
                <p className="text-sm text-[#4B5563]">Total Expenses</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#EF4444]/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#EF4444]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">{mockStats.pendingApprovals}</p>
                <p className="text-sm text-[#4B5563]">Pending Approvals</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Button 
            onClick={() => onNavigate?.('add-item')}
            className="h-16 bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex flex-col items-center justify-center space-y-1"
          >
            <Users className="w-5 h-5" />
            <span>Manage Users</span>
          </Button>
          
          <Button 
            onClick={() => onNavigate?.('analytics')}
            className="h-16 bg-[#22C55E] hover:bg-[#16A34A] text-white flex flex-col items-center justify-center space-y-1"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </Button>
          
          <Button 
            onClick={() => onNavigate?.('settings')}
            className="h-16 bg-[#FACC15] hover:bg-[#EAB308] text-white flex flex-col items-center justify-center space-y-1"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </Button>
          
          <Button 
            onClick={() => onNavigate?.('integrations')}
            className="h-16 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white flex flex-col items-center justify-center space-y-1"
          >
            <Plus className="w-5 h-5" />
            <span>Integrations</span>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="rules">Rules</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Metrics */}
              <Card className="p-6">
                <h3 className="text-[#111827] mb-4">Performance Metrics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[#4B5563]">Active Users</span>
                    <span className="text-[#111827]">{mockStats.activeUsers}/{mockStats.totalUsers}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#4B5563]">Avg Processing Time</span>
                    <span className="text-[#111827]">{mockStats.avgProcessingTime} days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#4B5563]">Company Currency</span>
                    <span className="text-[#111827]">{company.currency}</span>
                  </div>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="p-6">
                <h3 className="text-[#111827] mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#22C55E]" />
                    <span className="text-[#4B5563]">Sarah approved 3 expenses</span>
                    <span className="text-xs text-[#4B5563] ml-auto">2h ago</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Plus className="w-4 h-4 text-[#2563EB]" />
                    <span className="text-[#4B5563]">New employee John added</span>
                    <span className="text-xs text-[#4B5563] ml-auto">1d ago</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Settings className="w-4 h-4 text-[#FACC15]" />
                    <span className="text-[#4B5563]">Approval rules updated</span>
                    <span className="text-xs text-[#4B5563] ml-auto">2d ago</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#111827]">Team Members</h3>
                <Button size="sm" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
                  <Plus className="w-4 h-4 mr-1" />
                  Add User
                </Button>
              </div>
              
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-[#111827]">{member.name}</p>
                        <p className="text-sm text-[#4B5563]">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getRoleBadge(member.role)}
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="rules" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#111827]">Approval Rules</h3>
                <Button size="sm" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Rule
                </Button>
              </div>
              
              <div className="space-y-3">
                {approvalRules.map((rule) => (
                  <div key={rule.id} className="p-4 border border-[#E5E7EB] rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="text-[#111827]">{rule.name}</h4>
                          {rule.isDefault && (
                            <Badge className="bg-[#2563EB] text-white">Default</Badge>
                          )}
                        </div>
                        <p className="text-sm text-[#4B5563] mb-2">{rule.description}</p>
                        <p className="text-xs text-[#4B5563]">
                          Conditions: {rule.conditions}
                        </p>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        {!rule.isDefault && (
                          <Button variant="ghost" size="sm" className="text-[#EF4444]">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-[#4B5563]" />
                      <span className="text-sm text-[#4B5563]">
                        Approvers: {rule.approvers.join(', ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-[#FACC15] to-[#F59E0B] text-white border-0">
            <BarChart3 className="w-6 h-6 mb-2" />
            <h3 className="text-white mb-1">Analytics</h3>
            <p className="text-yellow-100 text-sm mb-3">View detailed reports</p>
            <Button 
              size="sm" 
              className="bg-white text-[#F59E0B] hover:bg-gray-100 w-full"
              onClick={() => onNavigate?.('analytics')}
            >
              View Reports
            </Button>
          </Card>

          <Card className="p-4 border-[#2563EB] border-2">
            <Settings className="w-6 h-6 text-[#2563EB] mb-2" />
            <h3 className="text-[#111827] mb-1">Settings</h3>
            <p className="text-[#4B5563] text-sm mb-3">Company preferences</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#2563EB] text-[#2563EB] w-full"
              onClick={() => onNavigate?.('settings')}
            >
              Configure
            </Button>
          </Card>
        </div>

        {/* Additional Action Cards */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Card className="p-4 bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white border-0">
            <Plus className="w-6 h-6 mb-2" />
            <h3 className="text-white mb-1">Add New</h3>
            <p className="text-green-100 text-sm mb-3">Users, categories & more</p>
            <Button 
              size="sm" 
              className="bg-white text-[#15803D] hover:bg-gray-100 w-full"
              onClick={() => onNavigate?.('add-item')}
            >
              Add Items
            </Button>
          </Card>

          <Card className="p-4 border-[#8B5CF6] border-2">
            <Settings className="w-6 h-6 text-[#8B5CF6] mb-2" />
            <h3 className="text-[#111827] mb-1">Integrations</h3>
            <p className="text-[#4B5563] text-sm mb-3">Connect external tools</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#8B5CF6] text-[#8B5CF6] w-full"
              onClick={() => onNavigate?.('integrations')}
            >
              Manage
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}