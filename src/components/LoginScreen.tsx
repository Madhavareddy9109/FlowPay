import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { FlowPayLogo } from './FlowPayLogo';
import { Lock, Mail } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onShowSignup: () => void;
}

export function LoginScreen({ onLogin, onShowSignup }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Hardcoded demo login (no backend)
      if (
        (email === "admin@company.com" && password === "demo123") ||
        (email === "manager@company.com" && password === "demo123") ||
        (email === "employee@company.com" && password === "demo123")
      ) {
        alert(`✅ Login successful as ${email}`);
        onLogin(email, password);
      } else {
        setErrors({ general: "❌ Invalid credentials, try demo ones" });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-white shadow-lg">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FlowPayLogo size="lg" />
          </div>
          <h1 className="text-[#111827] mb-2">Welcome to FlowPay</h1>
          <p className="text-[#4B5563]">Smart Expense Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.general && (
            <p className="text-[#EF4444] text-sm">{errors.general}</p>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#111827]">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`pl-10 ${errors.email ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.email && <p className="text-[#EF4444] text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#111827]">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`pl-10 ${errors.password ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.password && <p className="text-[#EF4444] text-sm">{errors.password}</p>}
          </div>

          <Button type="submit" className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[#4B5563]">
            Don't have a company account?{' '}
            <button 
              onClick={onShowSignup}
              className="text-[#2563EB] hover:underline"
            >
              Create Company
            </button>
          </p>
        </div>

        <div className="mt-8 p-4 bg-[#F9FAFB] rounded-lg">
          <p className="text-xs text-[#4B5563] mb-2">Demo Credentials:</p>
          <div className="space-y-1 text-xs">
            <p><strong>Admin:</strong> admin@company.com</p>
            <p><strong>Manager:</strong> manager@company.com</p>
            <p><strong>Employee:</strong> employee@company.com</p>
            <p className="text-[#4B5563]">Password: demo123</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
