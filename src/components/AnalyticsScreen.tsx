import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FlowPayLogo } from './FlowPayLogo';
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Calendar,
  Download,
  Filter,
  Eye,
  Users,
  Building2,
  CreditCard,
  Clock
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface AnalyticsScreenProps {
  user: any;
  company: any;
  onBack: () => void;
}

const mockExpenseData = [
  { month: 'Jan', amount: 4500, count: 45 },
  { month: 'Feb', amount: 5200, count: 52 },
  { month: 'Mar', amount: 4800, count: 48 },
  { month: 'Apr', amount: 6100, count: 61 },
  { month: 'May', amount: 5900, count: 59 },
  { month: 'Jun', amount: 7200, count: 72 }
];

const mockCategoryData = [
  { name: 'Travel', value: 35, amount: 12500, color: '#2563EB' },
  { name: 'Food', value: 25, amount: 8900, color: '#FACC15' },
  { name: 'Office', value: 20, amount: 7200, color: '#22C55E' },
  { name: 'Equipment', value: 15, amount: 5400, color: '#EF4444' },
  { name: 'Other', value: 5, amount: 1800, color: '#8B5CF6' }
];

const mockDepartmentData = [
  { department: 'Engineering', expenses: 15600, count: 78 },
  { department: 'Sales', expenses: 12400, count: 62 },
  { department: 'Marketing', expenses: 9800, count: 49 },
  { department: 'HR', expenses: 6200, count: 31 },
  { department: 'Finance', expenses: 4200, count: 21 }
];

export function AnalyticsScreen({ user, company, onBack }: AnalyticsScreenProps) {
  const [timeRange, setTimeRange] = useState('6months');
  const [activeView, setActiveView] = useState('overview');

  const totalAmount = mockExpenseData.reduce((sum, item) => sum + item.amount, 0);
  const totalCount = mockExpenseData.reduce((sum, item) => sum + item.count, 0);
  const avgPerExpense = totalAmount / totalCount;
  const lastMonthGrowth = 12.5;

  const handleExport = () => {
    // Mock export functionality
    const data = {
      period: timeRange,
      total_amount: totalAmount,
      total_expenses: totalCount,
      categories: mockCategoryData,
      departments: mockDepartmentData,
      monthly_trend: mockExpenseData
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowpay-analytics-${timeRange}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#2563EB]" />
            </div>
            <div>
              <p className="text-2xl text-[#111827]">${totalAmount.toLocaleString()}</p>
              <p className="text-xs text-[#4B5563]">Total Expenses</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-2xl text-[#111827]">{totalCount}</p>
              <p className="text-xs text-[#4B5563]">Total Reports</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#FACC15]/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#FACC15]" />
            </div>
            <div>
              <p className="text-2xl text-[#111827]">${avgPerExpense.toFixed(0)}</p>
              <p className="text-xs text-[#4B5563]">Avg per Report</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-2xl text-[#111827]">+{lastMonthGrowth}%</p>
              <p className="text-xs text-[#4B5563]">Growth</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Expense Trend Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#111827]">Expense Trends</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-[#4B5563]" />
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
                <SelectItem value="2years">2 Years</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockExpenseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'amount' ? `$${value.toLocaleString()}` : value,
                  name === 'amount' ? 'Amount' : 'Count'
                ]}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#2563EB"
                fill="#2563EB"
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-[#111827] mb-4">Expenses by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {mockCategoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-[#4B5563]">{item.name}</span>
                </div>
                <span className="text-sm text-[#111827]">${item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-[#111827] mb-4">Department Spending</h3>
          <div className="space-y-4">
            {mockDepartmentData.map((dept, index) => (
              <div key={dept.department} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#4B5563]">{dept.department}</span>
                  <span className="text-sm text-[#111827]">${dept.expenses.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#2563EB] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(dept.expenses / 15600) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[#4B5563]">{dept.count} expenses</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const views = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trends', label: 'Trends', icon: TrendingUp },
    { id: 'categories', label: 'Categories', icon: CreditCard },
    { id: 'departments', label: 'Departments', icon: Building2 }
  ];

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mb-6">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleExport}
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            variant="outline" 
            size="sm"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* View Tabs */}
        <div className="bg-white border border-gray-200 rounded-lg mb-6">
          <div className="flex space-x-8 overflow-x-auto px-6">
            {views.map((view) => {
              const Icon = view.icon;
              return (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                  activeView === view.id
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="whitespace-nowrap">{view.label}</span>
              </button>
            );
          })}
        </div>
      </div>

        {/* Content */}
        <div className="space-y-6">
          {renderOverview()}

          {/* Quick Insights */}
          <Card className="p-6 bg-gradient-to-r from-[#F0F9FF] to-[#EFF6FF] border-[#BFDBFE]">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-[#2563EB]" />
              <h3 className="text-[#111827]">💡 Quick Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-[#2563EB]">Peak Spending</p>
                <p className="text-[#4B5563]">June had the highest expenses at $7,200</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-[#2563EB]">Top Category</p>
                <p className="text-[#4B5563]">Travel accounts for 35% of all expenses</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-[#2563EB]">Growth Trend</p>
                <p className="text-[#4B5563]">12.5% increase compared to last period</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}