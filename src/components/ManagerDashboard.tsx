import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Users,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Settings
} from 'lucide-react';

interface ManagerDashboardProps {
  user: any;
  company: any;
  onNavigate?: (screen: string) => void;
}

// Mock pending expenses for approval
const mockPendingExpenses = [
  {
    id: '1',
    employeeName: 'Mike Employee',
    employeeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=employee',
    amount: 125.50,
    currency: 'USD',
    originalAmount: 125.50,
    originalCurrency: 'USD',
    category: 'Travel',
    description: 'Taxi to client meeting',
    date: '2024-10-03',
    receiptUrl: '#',
    submittedAt: '2024-10-03T14:30:00Z'
  },
  {
    id: '2',
    employeeName: 'Sarah Developer',
    employeeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    amount: 89.99,
    currency: 'USD',
    originalAmount: 75.00,
    originalCurrency: 'EUR',
    category: 'Meals',
    description: 'Business lunch with partners',
    date: '2024-10-02',
    receiptUrl: '#',
    submittedAt: '2024-10-02T16:45:00Z'
  },
  {
    id: '3',
    employeeName: 'John Designer',
    employeeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    amount: 299.99,
    currency: 'USD',
    originalAmount: 299.99,
    originalCurrency: 'USD',
    category: 'Software',
    description: 'Design software subscription',
    date: '2024-10-01',
    receiptUrl: '#',
    submittedAt: '2024-10-01T09:15:00Z'
  }
];

export function ManagerDashboard({ user, company, onNavigate }: ManagerDashboardProps) {
  const [pendingExpenses, setPendingExpenses] = useState(mockPendingExpenses);

  const totalPendingAmount = pendingExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const urgentExpenses = pendingExpenses.filter(expense => {
    const submittedDate = new Date(expense.submittedAt);
    const daysSinceSubmission = (Date.now() - submittedDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysSinceSubmission > 2;
  }).length;

  const handleQuickApprove = (expenseId: string) => {
    setPendingExpenses(prev => prev.filter(e => e.id !== expenseId));
    // In real app, would make API call
  };

  const handleQuickReject = (expenseId: string) => {
    setPendingExpenses(prev => prev.filter(e => e.id !== expenseId));
    // In real app, would make API call
  };

  const getUrgencyIndicator = (submittedAt: string) => {
    const submittedDate = new Date(submittedAt);
    const daysSinceSubmission = (Date.now() - submittedDate.getTime()) / (1000 * 60 * 60 * 24);
    
    if (daysSinceSubmission > 3) {
      return <AlertCircle className="w-4 h-4 text-[#EF4444]" />;
    } else if (daysSinceSubmission > 2) {
      return <AlertCircle className="w-4 h-4 text-[#EAB308]" />;
    }
    return null;
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#EAB308]/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#EAB308]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">{pendingExpenses.length}</p>
                <p className="text-sm text-[#4B5563]">Pending Approvals</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#22C55E]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">${totalPendingAmount.toFixed(2)}</p>
                <p className="text-sm text-[#4B5563]">Total Pending</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#EF4444]/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-[#EF4444]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">{urgentExpenses}</p>
                <p className="text-sm text-[#4B5563]">Urgent Items</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#111827]">8</p>
                <p className="text-sm text-[#4B5563]">Team Members</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 border-[#FACC15] border-2">
            <AlertCircle className="w-6 h-6 text-[#FACC15] mb-2" />
            <h3 className="text-[#111827] mb-1">Urgent</h3>
            <p className="text-[#4B5563] text-sm mb-3">{urgentExpenses} expenses need attention</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#FACC15] text-[#FACC15] w-full"
              onClick={() => onNavigate('approval-screen')}
            >
              Review Now
            </Button>
          </Card>

          <Card className="p-4 border-[#22C55E] border-2">
            <TrendingUp className="w-6 h-6 text-[#22C55E] mb-2" />
            <h3 className="text-[#111827] mb-1">This Week</h3>
            <p className="text-[#4B5563] text-sm mb-3">15 expenses approved</p>
            <Button variant="outline" size="sm" className="border-[#22C55E] text-[#22C55E] w-full">
              View Report
            </Button>
          </Card>
        </div>

        {/* Pending Approvals */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#111827]">Pending Approvals</h2>
            <Badge className="bg-[#EAB308] text-white">
              {pendingExpenses.length}
            </Badge>
          </div>

          <div className="space-y-4">
            {pendingExpenses.map((expense) => (
              <div key={expense.id} className="border border-[#E5E7EB] rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={expense.employeeAvatar} alt={expense.employeeName} />
                      <AvatarFallback>{expense.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="text-[#111827]">{expense.employeeName}</p>
                        {getUrgencyIndicator(expense.submittedAt)}
                      </div>
                      <p className="text-sm text-[#4B5563]">
                        {formatTimeAgo(expense.submittedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#111827]">
                      ${expense.amount.toFixed(2)}
                    </p>
                    {expense.originalCurrency !== company.currency && (
                      <p className="text-xs text-[#4B5563]">
                        {expense.originalAmount} {expense.originalCurrency}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-[#111827]">{expense.description}</p>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-[#4B5563]">
                    <span>{expense.category}</span>
                    <span>•</span>
                    <span>{new Date(expense.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-[#2563EB] text-[#2563EB]"
                    onClick={() => onNavigate('approval-screen', expense)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Review
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[#22C55E] hover:bg-[#16A34A] text-white"
                    onClick={() => handleQuickApprove(expense.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444] hover:text-white"
                    onClick={() => handleQuickReject(expense.id)}
                  >
                    <XCircle className="w-4 h-4 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {pendingExpenses.length === 0 && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-[#22C55E] mx-auto mb-3" />
              <p className="text-[#111827] mb-1">All caught up!</p>
              <p className="text-sm text-[#4B5563]">No pending expenses to review</p>
            </div>
          )}
        </Card>

        {/* Quick Actions */}
        <Card className="p-4 bg-[#F0F9FF] border-[#BFDBFE]">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-5 h-5 text-[#2563EB]" />
            <div>
              <h3 className="text-[#1E40AF]">Team Overview</h3>
              <p className="text-sm text-[#1E40AF]">
                You're managing 8 team members with excellent expense compliance
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate?.('analytics')}
              className="border-[#2563EB] text-[#2563EB]"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate?.('settings')}
              className="border-[#2563EB] text-[#2563EB]"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}