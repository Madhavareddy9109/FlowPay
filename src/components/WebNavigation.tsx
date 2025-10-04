import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  History, 
  CheckSquare, 
  Settings, 
  BarChart3, 
  Plus, 
  Link,
  Users,
  LogOut,
  User
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { FlowPayLogo } from './FlowPayLogo';

interface WebNavigationProps {
  currentScreen: string;
  userRole: 'admin' | 'manager' | 'employee';
  user: any;
  company: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function WebNavigation({ 
  currentScreen, 
  userRole, 
  user, 
  company, 
  onNavigate, 
  onLogout 
}: WebNavigationProps) {
  const getDashboardForRole = (role: string) => {
    switch(role) {
      case 'admin': return 'admin-dashboard';
      case 'manager': return 'manager-dashboard';
      case 'employee': return 'employee-dashboard';
      default: return 'login';
    }
  };

  const getNavigationItems = () => {
    const dashboardScreen = getDashboardForRole(userRole);
    
    const commonItems = [
      {
        id: dashboardScreen,
        label: 'Dashboard',
        icon: LayoutDashboard,
        screen: dashboardScreen
      },
      {
        id: 'expense-history',
        label: 'Expense History',
        icon: History,
        screen: 'expense-history'
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: Settings,
        screen: 'settings'
      }
    ];

    if (userRole === 'admin') {
      return [
        ...commonItems.slice(0, 1), // Dashboard
        {
          id: 'add-item',
          label: 'Manage Users',
          icon: Users,
          screen: 'add-item'
        },
        {
          id: 'analytics',
          label: 'Analytics',
          icon: BarChart3,
          screen: 'analytics'
        },
        {
          id: 'integrations',
          label: 'Integrations',
          icon: Link,
          screen: 'integrations'
        },
        ...commonItems.slice(1) // History, Settings
      ];
    } else if (userRole === 'manager') {
      return [
        ...commonItems.slice(0, 1), // Dashboard
        {
          id: 'approval-screen',
          label: 'Approvals',
          icon: CheckSquare,
          screen: 'approval-screen'
        },
        {
          id: 'analytics',
          label: 'Analytics',
          icon: BarChart3,
          screen: 'analytics'
        },
        ...commonItems.slice(1) // History, Settings
      ];
    } else {
      return [
        ...commonItems.slice(0, 1), // Dashboard
        {
          id: 'expense-form',
          label: 'Add Expense',
          icon: Plus,
          screen: 'expense-form'
        },
        ...commonItems.slice(1) // History, Settings
      ];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <FlowPayLogo size="sm" className="" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-semibold text-gray-900 leading-tight">FlowPay</h1>
              <p className="text-sm text-gray-500 leading-tight">{company.name}</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.screen)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-[#2563EB] text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>
                <User className="w-5 h-5" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}