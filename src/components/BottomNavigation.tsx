import React from 'react';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Receipt, 
  History, 
  Users, 
  CheckSquare, 
  LogOut,
  Settings
} from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  userRole: string;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function BottomNavigation({ currentScreen, userRole, onNavigate, onLogout }: BottomNavigationProps) {
  const getNavigationItems = () => {
    const baseItems = [
      {
        id: getDashboardForRole(userRole),
        icon: LayoutDashboard,
        label: 'Dashboard',
        roles: ['admin', 'manager', 'employee']
      }
    ];

    const roleSpecificItems = {
      admin: [
        { id: 'admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'expense-history', icon: History, label: 'Reports' }
      ],
      manager: [
        { id: 'manager-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'expense-history', icon: History, label: 'History' }
      ],
      employee: [
        { id: 'employee-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'expense-form', icon: Receipt, label: 'New Expense' },
        { id: 'expense-history', icon: History, label: 'History' }
      ]
    };

    return roleSpecificItems[userRole] || [];
  };

  const getDashboardForRole = (role: string) => {
    switch(role) {
      case 'admin': return 'admin-dashboard';
      case 'manager': return 'manager-dashboard';
      case 'employee': return 'employee-dashboard';
      default: return 'employee-dashboard';
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-pb">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 p-2 h-auto ${
                isActive 
                  ? 'text-[#2563EB] bg-[#EFF6FF]' 
                  : 'text-[#4B5563] hover:text-[#2563EB]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onLogout}
          className="flex flex-col items-center gap-1 p-2 h-auto text-[#4B5563] hover:text-[#EF4444]"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs">Logout</span>
        </Button>
      </div>
    </div>
  );
}