import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Plus, 
  Receipt, 
  Clock, 
  CheckCircle, 
  XCircle, 
  DollarSign,
  TrendingUp,
  Calendar,
  Settings
} from 'lucide-react';

interface EmployeeDashboardProps {
  user: any;
  company: any;
  onNavigate?: (screen: string) => void;
}

// Mock recent expenses data
const mockExpenses = [
  {
    id: '1',
    amount: 125.50,
    currency: 'USD',
    originalAmount: 125.50,
    originalCurrency: 'USD',
    category: 'Travel',
    description: 'Taxi to client meeting',
    date: '2024-10-03',
    status: 'pending',
    receiptUrl: '#'
  },
  {
    id: '2',
    amount: 89.99,
    currency: 'USD',
    originalAmount: 75.00,
    originalCurrency: 'EUR',
    category: 'Meals',
    description: 'Business lunch with partners',
    date: '2024-10-02',
    status: 'approved',
    receiptUrl: '#'
  },
  {
    id: '3',
    amount: 45.00,
    currency: 'USD',
    originalAmount: 45.00,
    originalCurrency: 'USD',
    category: 'Office Supplies',
    description: 'Notebook and pens',
    date: '2024-10-01',
    status: 'rejected',
    receiptUrl: '#',
    comment: 'Please use company-approved suppliers'
  }
];

export function EmployeeDashboard({ user, company, onNavigate }: EmployeeDashboardProps) {
  const [recentExpenses] = useState(mockExpenses);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      approved: { color: 'bg-[#22C55E]', text: 'Approved' },
      pending: { color: 'bg-[#EAB308]', text: 'Pending' },
      rejected: { color: 'bg-[#EF4444]', text: 'Rejected' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <Badge className={`${config.color} text-white hover:${config.color}`}>
        {config.text}
      </Badge>
    );
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-[#22C55E]" />;
      case 'pending': return <Clock className="w-4 h-4 text-[#EAB308]" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-[#EF4444]" />;
      default: return <Clock className="w-4 h-4 text-[#EAB308]" />;
    }
  };

  const totalThisMonth = recentExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const pendingExpenses = recentExpenses.filter(e => e.status === 'pending').length;
  const approvedExpenses = recentExpenses.filter(e => e.status === 'approved').length;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-[#2563EB] rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-white">Welcome back</h1>
                <p className="text-blue-100">{user.name}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-white/10 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <DollarSign className="w-4 h-4" />
                <span className="text-blue-100 text-sm">This Month</span>
              </div>
              <p className="text-white">${totalThisMonth.toFixed(2)}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-blue-100 text-sm">Pending</span>
              </div>
              <p className="text-white">{pendingExpenses} expenses</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-[#FACC15] to-[#F59E0B] text-white border-0">
            <Receipt className="w-6 h-6 mb-2" />
            <h3 className="text-white mb-1">New Expense</h3>
            <p className="text-yellow-100 text-sm mb-3">Submit a new expense report</p>
            <Button 
              size="sm" 
              className="bg-white text-[#F59E0B] hover:bg-gray-100 w-full"
              onClick={() => onNavigate?.('expense-form')}
            >
              <Plus className="w-4 h-4 mr-1" />
              Create
            </Button>
          </Card>

          <Card className="p-4 border-[#2563EB] border-2">
            <TrendingUp className="w-6 h-6 text-[#2563EB] mb-2" />
            <h3 className="text-[#111827] mb-1">Statistics</h3>
            <p className="text-[#4B5563] text-sm mb-3">{approvedExpenses} approved this month</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#2563EB] text-[#2563EB] w-full"
              onClick={() => onNavigate?.('expense-history')}
            >
              View Details
            </Button>
          </Card>
        </div>

        {/* Additional Actions */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Card className="p-4 bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white border-0">
            <TrendingUp className="w-6 h-6 mb-2" />
            <h3 className="text-white mb-1">Analytics</h3>
            <p className="text-green-100 text-sm mb-3">View your expense trends</p>
            <Button 
              size="sm" 
              className="bg-white text-[#15803D] hover:bg-gray-100 w-full"
              onClick={() => onNavigate?.('analytics')}
            >
              View Analytics
            </Button>
          </Card>

          <Card className="p-4 border-[#8B5CF6] border-2">
            <Settings className="w-6 h-6 text-[#8B5CF6] mb-2" />
            <h3 className="text-[#111827] mb-1">Settings</h3>
            <p className="text-[#4B5563] text-sm mb-3">Manage your preferences</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#8B5CF6] text-[#8B5CF6] w-full"
              onClick={() => onNavigate?.('settings')}
            >
              Configure
            </Button>
          </Card>
        </div>

        {/* Recent Expenses */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#111827]">Recent Expenses</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-[#2563EB]"
              onClick={() => onNavigate?.('expense-history')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {recentExpenses.slice(0, 3).map((expense) => (
              <div key={expense.id} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(expense.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="text-[#111827]">{expense.description}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-[#4B5563]">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(expense.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{expense.category}</span>
                    </div>
                    {expense.comment && (
                      <p className="text-xs text-[#EF4444] mt-1">{expense.comment}</p>
                    )}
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
                  <div className="mt-1">
                    {getStatusBadge(expense.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {recentExpenses.length === 0 && (
            <div className="text-center py-8">
              <Receipt className="w-12 h-12 text-[#4B5563] mx-auto mb-3" />
              <p className="text-[#4B5563]">No expenses yet</p>
              <p className="text-sm text-[#4B5563] mb-4">Create your first expense report</p>
              <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Expense
              </Button>
            </div>
          )}
        </Card>

        {/* Tips */}
        <Card className="p-4 bg-[#F0F9FF] border-[#BFDBFE]">
          <h3 className="text-[#1E40AF] mb-2">💡 FlowPay Pro Tip</h3>
          <p className="text-sm text-[#1E40AF]">
            Upload receipts immediately after purchases to speed up your FlowPay approval process.
          </p>
        </Card>
      </div>
    </div>
  );
}