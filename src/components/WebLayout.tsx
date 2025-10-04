import React from 'react';
import { WebNavigation } from './WebNavigation';

interface WebLayoutProps {
  currentScreen: string;
  userRole: 'admin' | 'manager' | 'employee';
  user: any;
  company: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export function WebLayout({ 
  currentScreen, 
  userRole, 
  user, 
  company, 
  onNavigate, 
  onLogout,
  children 
}: WebLayoutProps) {
  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      {/* Sidebar Navigation */}
      <WebNavigation
        currentScreen={currentScreen}
        userRole={userRole}
        user={user}
        company={company}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                {getPageTitle(currentScreen)}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {getPageDescription(currentScreen, userRole)}
              </p>
            </div>
            <div className="text-sm text-gray-500">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </header>
        
        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function getPageTitle(screen: string): string {
  switch(screen) {
    case 'admin-dashboard': return 'Admin Dashboard';
    case 'manager-dashboard': return 'Manager Dashboard';
    case 'employee-dashboard': return 'Employee Dashboard';
    case 'expense-form': return 'Add New Expense';
    case 'expense-history': return 'Expense History';
    case 'approval-screen': return 'Expense Approvals';
    case 'settings': return 'Settings';
    case 'analytics': return 'Analytics';
    case 'add-item': return 'User Management';
    case 'integrations': return 'Integrations';
    default: return 'FlowPay';
  }
}

function getPageDescription(screen: string, userRole: string): string {
  switch(screen) {
    case 'admin-dashboard': return 'Manage your organization and oversee all expense activities';
    case 'manager-dashboard': return 'Review and approve team expenses';
    case 'employee-dashboard': return 'Submit and track your expense reports';
    case 'expense-form': return 'Submit a new expense for approval';
    case 'expense-history': return 'View and manage your expense history';
    case 'approval-screen': return 'Review pending expense approvals';
    case 'settings': return 'Configure your account and preferences';
    case 'analytics': return 'View insights and reports on expense data';
    case 'add-item': return 'Manage users, categories, and departments';
    case 'integrations': return 'Connect external services and applications';
    default: return 'Smart Expense Management System';
  }
}