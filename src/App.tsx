import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen } from './components/SignupScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { ManagerDashboard } from './components/ManagerDashboard';
import { EmployeeDashboard } from './components/EmployeeDashboard';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseHistory } from './components/ExpenseHistory';
import { ApprovalScreen } from './components/ApprovalScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { AnalyticsScreen } from './components/AnalyticsScreen';
import { AddItemScreen } from './components/AddItemScreen';
import { IntegrationsScreen } from './components/IntegrationsScreen';
import { WebLayout } from './components/WebLayout';
import { toast, Toaster } from 'sonner@2.0.3';

// Mock user data
const mockUsers = [
  { 
    id: '1', 
    email: 'admin@company.com', 
    name: 'John Admin', 
    role: 'admin', 
    companyId: 'comp1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
  },
  { 
    id: '2', 
    email: 'manager@company.com', 
    name: 'Sarah Manager', 
    role: 'manager', 
    companyId: 'comp1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager'
  },
  { 
    id: '3', 
    email: 'employee@company.com', 
    name: 'Mike Employee', 
    role: 'employee', 
    companyId: 'comp1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=employee'
  }
];

// Mock company data
const mockCompany = {
  id: 'comp1',
  name: 'TechCorp Solutions',
  currency: 'USD',
  country: 'United States'
};

// Mock expense for approval screen
const mockExpenseForApproval = {
  id: '1',
  employeeName: 'Mike Employee',
  employeeEmail: 'mike@company.com',
  employeeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=employee',
  amount: 125.50,
  currency: 'USD',
  originalAmount: 125.50,
  originalCurrency: 'USD',
  category: 'Travel',
  description: 'Taxi to client meeting with ABC Corp. The meeting was scheduled at their downtown office and public transport was not available at that time.',
  date: '2024-10-03',
  receiptUrl: 'https://images.unsplash.com/photo-1554224155-cfa08c2a758f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxfHwxNzU5NTQ4NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  submittedAt: '2024-10-03T14:30:00Z',
  status: 'pending',
  department: 'Sales',
  project: 'ABC Corp Deal',
  businessJustification: 'Essential travel for closing major client deal worth $50K ARR'
};

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [showSignup, setShowSignup] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);

  const handleLogin = (email, password) => {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      setCurrentScreen(getDashboardForRole(user.role));
      toast.success(`Welcome back, ${user.name}!`);
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleSignup = (userData) => {
    // In a real app, this would create a new company and admin user
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: 'admin',
      companyId: 'comp1',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`
    };
    setCurrentUser(newUser);
    setCurrentScreen('admin-dashboard');
    toast.success('Company created successfully!');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('login');
    setShowSignup(false);
    toast.success('Logged out successfully');
  };

  const getDashboardForRole = (role) => {
    switch(role) {
      case 'admin': return 'admin-dashboard';
      case 'manager': return 'manager-dashboard';
      case 'employee': return 'employee-dashboard';
      default: return 'login';
    }
  };

  const handleNavigation = (screen, data = null) => {
    setCurrentScreen(screen);
    if (screen === 'approval-screen' && data) {
      setSelectedExpense(data);
    }
  };

  const handleSplashComplete = () => {
    setCurrentScreen('login');
  };

  const renderScreen = () => {
    if (currentScreen === 'splash') {
      return <SplashScreen onComplete={handleSplashComplete} />;
    }

    if (!currentUser) {
      if (showSignup) {
        return (
          <SignupScreen 
            onSignup={handleSignup}
            onBackToLogin={() => setShowSignup(false)}
          />
        );
      }
      return (
        <LoginScreen 
          onLogin={handleLogin}
          onShowSignup={() => setShowSignup(true)}
        />
      );
    }

    switch(currentScreen) {
      case 'admin-dashboard':
        return <AdminDashboard user={currentUser} company={mockCompany} onNavigate={handleNavigation} />;
      case 'manager-dashboard':
        return <ManagerDashboard user={currentUser} company={mockCompany} onNavigate={handleNavigation} />;
      case 'employee-dashboard':
        return <EmployeeDashboard user={currentUser} company={mockCompany} onNavigate={handleNavigation} />;
      case 'expense-form':
        return <ExpenseForm user={currentUser} company={mockCompany} onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} />;
      case 'expense-history':
        return <ExpenseHistory user={currentUser} onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} />;
      case 'approval-screen':
        return <ApprovalScreen 
          user={currentUser} 
          expense={selectedExpense || mockExpenseForApproval}
          onBack={() => setCurrentScreen('manager-dashboard')} 
        />;
      case 'settings':
        return <SettingsScreen 
          user={currentUser} 
          company={mockCompany}
          onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} 
        />;
      case 'analytics':
        return <AnalyticsScreen 
          user={currentUser} 
          company={mockCompany}
          onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} 
        />;
      case 'add-item':
        return <AddItemScreen 
          user={currentUser} 
          company={mockCompany}
          onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} 
        />;
      case 'integrations':
        return <IntegrationsScreen 
          user={currentUser} 
          company={mockCompany}
          onBack={() => setCurrentScreen(getDashboardForRole(currentUser.role))} 
        />;
      default:
        return <div>Screen not found</div>;
    }
  };

  // For authentication screens, render without layout
  if (currentScreen === 'splash' || !currentUser) {
    return (
      <div className="min-h-screen bg-[#F9FAFB]">
        {renderScreen()}
        <Toaster position="top-center" richColors />
      </div>
    );
  }

  // For authenticated screens, use web layout
  return (
    <div className="h-screen bg-[#F9FAFB]">
      <WebLayout
        currentScreen={currentScreen}
        userRole={currentUser.role}
        user={currentUser}
        company={mockCompany}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
      >
        {renderScreen()}
      </WebLayout>
      
      <Toaster position="top-center" richColors />
    </div>
  );
}