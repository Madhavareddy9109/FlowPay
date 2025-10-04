import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Search, 
  Filter,
  Download,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Receipt
} from 'lucide-react';

interface ExpenseHistoryProps {
  user: any;
  onBack: () => void;
}

// Mock expense history data
const mockExpenseHistory = [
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
    receiptUrl: '#',
    submittedAt: '2024-10-03T14:30:00Z',
    approvedBy: null,
    comment: null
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
    receiptUrl: '#',
    submittedAt: '2024-10-02T16:45:00Z',
    approvedBy: 'Sarah Manager',
    approvedAt: '2024-10-03T09:15:00Z',
    comment: 'Approved - valid business expense'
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
    submittedAt: '2024-10-01T10:20:00Z',
    rejectedBy: 'Sarah Manager',
    rejectedAt: '2024-10-01T15:30:00Z',
    comment: 'Please use company-approved suppliers'
  },
  {
    id: '4',
    amount: 299.99,
    currency: 'USD',
    originalAmount: 299.99,
    originalCurrency: 'USD',
    category: 'Software',
    description: 'Design software subscription',
    date: '2024-09-28',
    status: 'approved',
    receiptUrl: '#',
    submittedAt: '2024-09-28T11:00:00Z',
    approvedBy: 'John Admin',
    approvedAt: '2024-09-29T14:20:00Z',
    comment: 'Approved for quarterly subscription'
  },
  {
    id: '5',
    amount: 67.89,
    currency: 'USD',
    originalAmount: 58.00,
    originalCurrency: 'GBP',
    category: 'Travel',
    description: 'Train ticket to conference',
    date: '2024-09-25',
    status: 'approved',
    receiptUrl: '#',
    submittedAt: '2024-09-25T08:30:00Z',
    approvedBy: 'Sarah Manager',
    approvedAt: '2024-09-25T16:45:00Z',
    comment: 'Conference travel approved'
  }
];

export function ExpenseHistory({ user, onBack }: ExpenseHistoryProps) {
  const [expenses] = useState(mockExpenseHistory);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('all');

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || expense.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
    const matchesTab = activeTab === 'all' || expense.status === activeTab;
    
    return matchesSearch && matchesStatus && matchesCategory && matchesTab;
  });

  const getExpensesByStatus = (status: string) => {
    return expenses.filter(expense => expense.status === status);
  };

  const getTotalAmount = (expenseList: any[]) => {
    return expenseList.reduce((sum, expense) => sum + expense.amount, 0);
  };

  const categories = [...new Set(expenses.map(e => e.category))];

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Export Button */}
        <div className="flex justify-end">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="p-4">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Select onValueChange={setStatusFilter} value={statusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              
              <Select onValueChange={setCategoryFilter} value={categoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="approved">
              <div className="flex items-center space-x-1">
                <CheckCircle className="w-3 h-3" />
                <span className="hidden sm:inline">{getExpensesByStatus('approved').length}</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="pending">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span className="hidden sm:inline">{getExpensesByStatus('pending').length}</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="rejected">
              <div className="flex items-center space-x-1">
                <XCircle className="w-3 h-3" />
                <span className="hidden sm:inline">{getExpensesByStatus('rejected').length}</span>
              </div>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {/* Summary Card */}
            <Card className="p-4 bg-[#F0F9FF] border-[#BFDBFE]">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-[#1E40AF]">
                    {activeTab === 'all' ? 'Total' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Amount
                  </p>
                  <p className="text-[#1E40AF]">
                    ${getTotalAmount(filteredExpenses).toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#1E40AF]">Count</p>
                  <p className="text-[#1E40AF]">{filteredExpenses.length} expenses</p>
                </div>
              </div>
            </Card>

            {/* Expense List */}
            <div className="space-y-3">
              {filteredExpenses.map((expense) => (
                <Card key={expense.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(expense.status)}
                      <div className="flex-1">
                        <p className="text-[#111827]">{expense.description}</p>
                        <div className="flex items-center space-x-2 text-sm text-[#4B5563] mt-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(expense.date)}</span>
                          <span>•</span>
                          <span>{expense.category}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#111827]">
                        ${expense.amount.toFixed(2)}
                      </p>
                      {expense.originalCurrency !== expense.currency && (
                        <p className="text-xs text-[#4B5563]">
                          {expense.originalAmount} {expense.originalCurrency}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(expense.status)}
                      <Button variant="ghost" size="sm" className="text-[#2563EB] p-1">
                        <Receipt className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#2563EB]">
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                  </div>

                  {/* Status-specific information */}
                  {expense.status === 'approved' && expense.approvedBy && (
                    <div className="mt-3 p-2 bg-[#F0FDF4] border border-[#BBF7D0] rounded">
                      <p className="text-xs text-[#166534]">
                        Approved by {expense.approvedBy} on {formatDate(expense.approvedAt)}
                      </p>
                      {expense.comment && (
                        <p className="text-xs text-[#166534] mt-1">"{expense.comment}"</p>
                      )}
                    </div>
                  )}

                  {expense.status === 'rejected' && expense.rejectedBy && (
                    <div className="mt-3 p-2 bg-[#FEF2F2] border border-[#FECACA] rounded">
                      <p className="text-xs text-[#991B1B]">
                        Rejected by {expense.rejectedBy} on {formatDate(expense.rejectedAt)}
                      </p>
                      {expense.comment && (
                        <p className="text-xs text-[#991B1B] mt-1">"{expense.comment}"</p>
                      )}
                    </div>
                  )}

                  {expense.status === 'pending' && (
                    <div className="mt-3 p-2 bg-[#FFFBEB] border border-[#FED7AA] rounded">
                      <p className="text-xs text-[#92400E]">
                        Submitted on {formatDate(expense.submittedAt)} - awaiting approval
                      </p>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {filteredExpenses.length === 0 && (
              <Card className="p-8 text-center">
                <Receipt className="w-12 h-12 text-[#4B5563] mx-auto mb-3" />
                <p className="text-[#111827] mb-1">No expenses found</p>
                <p className="text-sm text-[#4B5563]">
                  {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Start by submitting your first expense'
                  }
                </p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}