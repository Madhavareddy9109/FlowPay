import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { FlowPayLogo } from './FlowPayLogo';
import { 
  ArrowLeft, 
  Plus, 
  User, 
  Users, 
  Building2, 
  Tag,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Trash2,
  Edit3,
  Check,
  X
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AddItemScreenProps {
  user: any;
  company: any;
  onBack: () => void;
}

const mockUsers = [
  { id: '1', name: 'John Smith', email: 'john@company.com', role: 'employee', department: 'Engineering', status: 'active' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'manager', department: 'Sales', status: 'active' },
  { id: '3', name: 'Mike Wilson', email: 'mike@company.com', role: 'employee', department: 'Marketing', status: 'inactive' }
];

const mockCategories = [
  { id: '1', name: 'Travel', description: 'Business travel expenses', limit: 5000 },
  { id: '2', name: 'Food & Entertainment', description: 'Meals and client entertainment', limit: 1000 },
  { id: '3', name: 'Office Supplies', description: 'Office equipment and supplies', limit: 500 },
  { id: '4', name: 'Software', description: 'Software licenses and subscriptions', limit: 2000 }
];

const mockDepartments = [
  { id: '1', name: 'Engineering', budget: 50000, head: 'Sarah Johnson', employees: 15 },
  { id: '2', name: 'Sales', budget: 30000, head: 'Mike Wilson', employees: 8 },
  { id: '3', name: 'Marketing', budget: 25000, head: 'Lisa Chen', employees: 6 },
  { id: '4', name: 'HR', budget: 15000, head: 'David Brown', employees: 3 }
];

export function AddItemScreen({ user, company, onBack }: AddItemScreenProps) {
  const [activeTab, setActiveTab] = useState('users');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'employee',
    department: '',
    manager: ''
  });

  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    limit: ''
  });

  const [newDepartment, setNewDepartment] = useState({
    name: '',
    budget: '',
    head: '',
    description: ''
  });

  const tabs = [
    { id: 'users', label: 'Users', icon: Users, count: mockUsers.length },
    { id: 'categories', label: 'Categories', icon: Tag, count: mockCategories.length },
    { id: 'departments', label: 'Departments', icon: Building2, count: mockDepartments.length }
  ];

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email || !newUser.department) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('User added successfully!');
    setNewUser({ name: '', email: '', phone: '', role: 'employee', department: '', manager: '' });
    setShowAddForm(false);
  };

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.limit) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Category added successfully!');
    setNewCategory({ name: '', description: '', limit: '' });
    setShowAddForm(false);
  };

  const handleAddDepartment = () => {
    if (!newDepartment.name || !newDepartment.budget) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Department added successfully!');
    setNewDepartment({ name: '', budget: '', head: '', description: '' });
    setShowAddForm(false);
  };

  const renderUserForm = () => (
    <Card className="p-6">
      <h3 className="text-[#111827] mb-4">Add New User</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Full Name *</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                className="pl-10"
                placeholder="Enter full name"
                value={newUser.name}
                onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <Label>Email Address *</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                className="pl-10"
                type="email"
                placeholder="user@company.com"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <Label>Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                className="pl-10"
                placeholder="+1 (555) 123-4567"
                value={newUser.phone}
                onChange={(e) => setNewUser(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <Label>Role *</Label>
            <Select value={newUser.role} onValueChange={(value) => setNewUser(prev => ({ ...prev, role: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employee">Employee</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Department *</Label>
            <Select value={newUser.department} onValueChange={(value) => setNewUser(prev => ({ ...prev, department: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                {mockDepartments.map(dept => (
                  <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Manager</Label>
            <Select value={newUser.manager} onValueChange={(value) => setNewUser(prev => ({ ...prev, manager: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select manager" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers.filter(u => u.role === 'manager').map(manager => (
                  <SelectItem key={manager.id} value={manager.name}>{manager.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex space-x-3 pt-4">
          <Button onClick={handleAddUser} className="bg-[#2563EB] hover:bg-[#1D4ED8]">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
          <Button variant="outline" onClick={() => setShowAddForm(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderCategoryForm = () => (
    <Card className="p-6">
      <h3 className="text-[#111827] mb-4">Add New Category</h3>
      <div className="space-y-4">
        <div>
          <Label>Category Name *</Label>
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
            <Input
              className="pl-10"
              placeholder="e.g., Travel, Food, Equipment"
              value={newCategory.name}
              onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
        </div>
        <div>
          <Label>Description</Label>
          <textarea
            className="w-full p-3 border border-[rgba(0,0,0,0.1)] rounded-lg resize-none"
            rows="3"
            placeholder="Brief description of this category"
            value={newCategory.description}
            onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
          />
        </div>
        <div>
          <Label>Spending Limit *</Label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
            <Input
              className="pl-10"
              type="number"
              placeholder="0.00"
              value={newCategory.limit}
              onChange={(e) => setNewCategory(prev => ({ ...prev, limit: e.target.value }))}
            />
          </div>
        </div>
        <div className="flex space-x-3 pt-4">
          <Button onClick={handleAddCategory} className="bg-[#2563EB] hover:bg-[#1D4ED8]">
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>
          <Button variant="outline" onClick={() => setShowAddForm(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderDepartmentForm = () => (
    <Card className="p-6">
      <h3 className="text-[#111827] mb-4">Add New Department</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Department Name *</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                className="pl-10"
                placeholder="e.g., Engineering, Sales"
                value={newDepartment.name}
                onChange={(e) => setNewDepartment(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <Label>Annual Budget *</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                className="pl-10"
                type="number"
                placeholder="0.00"
                value={newDepartment.budget}
                onChange={(e) => setNewDepartment(prev => ({ ...prev, budget: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <Label>Department Head</Label>
            <Select value={newDepartment.head} onValueChange={(value) => setNewDepartment(prev => ({ ...prev, head: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select department head" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers.map(user => (
                  <SelectItem key={user.id} value={user.name}>{user.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <Label>Description</Label>
          <textarea
            className="w-full p-3 border border-[rgba(0,0,0,0.1)] rounded-lg resize-none"
            rows="3"
            placeholder="Brief description of this department"
            value={newDepartment.description}
            onChange={(e) => setNewDepartment(prev => ({ ...prev, description: e.target.value }))}
          />
        </div>
        <div className="flex space-x-3 pt-4">
          <Button onClick={handleAddDepartment} className="bg-[#2563EB] hover:bg-[#1D4ED8]">
            <Plus className="w-4 h-4 mr-2" />
            Add Department
          </Button>
          <Button variant="outline" onClick={() => setShowAddForm(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderUsersList = () => (
    <div className="space-y-4">
      {mockUsers.map((userItem) => (
        <Card key={userItem.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-[#111827]">{userItem.name}</h4>
                <p className="text-sm text-[#4B5563]">{userItem.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant={userItem.status === 'active' ? 'default' : 'secondary'}>
                    {userItem.role}
                  </Badge>
                  <span className="text-xs text-[#4B5563]">{userItem.department}</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderCategoriesList = () => (
    <div className="space-y-4">
      {mockCategories.map((category) => (
        <Card key={category.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#FACC15] rounded-full flex items-center justify-center">
                <Tag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-[#111827]">{category.name}</h4>
                <p className="text-sm text-[#4B5563]">{category.description}</p>
                <p className="text-sm text-[#2563EB] mt-1">Limit: ${category.limit.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderDepartmentsList = () => (
    <div className="space-y-4">
      {mockDepartments.map((dept) => (
        <Card key={dept.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#22C55E] rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-[#111827]">{dept.name}</h4>
                <p className="text-sm text-[#4B5563]">Head: {dept.head}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <p className="text-sm text-[#2563EB]">Budget: ${dept.budget.toLocaleString()}</p>
                  <p className="text-sm text-[#4B5563]">{dept.employees} employees</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderContent = () => {
    if (showAddForm) {
      switch(activeTab) {
        case 'users': return renderUserForm();
        case 'categories': return renderCategoryForm();
        case 'departments': return renderDepartmentForm();
        default: return renderUserForm();
      }
    }

    switch(activeTab) {
      case 'users': return renderUsersList();
      case 'categories': return renderCategoriesList();
      case 'departments': return renderDepartmentsList();
      default: return renderUsersList();
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Add Button */}
        {!showAddForm && (
          <div className="flex justify-end mb-6">
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-[#2563EB] hover:bg-[#1D4ED8]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add {activeTab.slice(0, -1)}
            </Button>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white border border-gray-200 rounded-lg mb-6">
          <div className="flex space-x-8 overflow-x-auto px-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowAddForm(false);
                }}
                className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="whitespace-nowrap">{tab.label}</span>
                <Badge variant="secondary" className="ml-1">
                  {tab.count}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

        {/* Content */}
        <div className="space-y-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}