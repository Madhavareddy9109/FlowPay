import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FlowPayLogo } from './FlowPayLogo';
import { DollarSign, ArrowLeft, Globe, User, Mail, Lock } from 'lucide-react';

interface SignupScreenProps {
  onSignup: (userData: any) => void;
  onBackToLogin: () => void;
}

// Mock countries data (simplified RestCountries API response)
const mockCountries = [
  { name: 'United States', code: 'US', currency: 'USD' },
  { name: 'United Kingdom', code: 'GB', currency: 'GBP' },
  { name: 'Canada', code: 'CA', currency: 'CAD' },
  { name: 'Australia', code: 'AU', currency: 'AUD' },
  { name: 'Germany', code: 'DE', currency: 'EUR' },
  { name: 'France', code: 'FR', currency: 'EUR' },
  { name: 'Japan', code: 'JP', currency: 'JPY' },
  { name: 'India', code: 'IN', currency: 'INR' },
];

export function SignupScreen({ onSignup, onBackToLogin }: SignupScreenProps) {
  const [formData, setFormData] = useState({
    companyName: '',
    adminName: '',
    email: '',
    password: '',
    confirmPassword: '',
    country: '',
    currency: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState(false);

  const handleCountryChange = (countryCode: string) => {
    const selectedCountry = mockCountries.find(c => c.code === countryCode);
    setFormData(prev => ({
      ...prev,
      country: countryCode,
      currency: selectedCountry?.currency || ''
    }));
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    
    if (!formData.adminName.trim()) {
      newErrors.adminName = 'Admin name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.country) {
      newErrors.country = 'Please select a country';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      
      // Simulate API call delay
      setTimeout(() => {
        onSignup(formData);
        setLoading(false);
      }, 1000);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-white shadow-lg">
        {/* Header with Logo */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <FlowPayLogo size="md" />
          </div>
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onBackToLogin}
              className="p-1"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex-1 text-center">
              <h1 className="text-[#111827]">Create Company</h1>
              <p className="text-[#4B5563]">Set up your FlowPay workspace</p>
            </div>
            <div className="w-8"></div> {/* Spacer for centering */}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-[#111827]">Company Name</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="companyName"
                placeholder="Enter company name"
                value={formData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className={`pl-10 ${errors.companyName ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.companyName && <p className="text-[#EF4444] text-sm">{errors.companyName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="adminName" className="text-[#111827]">Admin Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="adminName"
                placeholder="Enter your full name"
                value={formData.adminName}
                onChange={(e) => handleInputChange('adminName', e.target.value)}
                className={`pl-10 ${errors.adminName ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.adminName && <p className="text-[#EF4444] text-sm">{errors.adminName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#111827]">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="email"
                type="email"
                placeholder="admin@company.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`pl-10 ${errors.email ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.email && <p className="text-[#EF4444] text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="country" className="text-[#111827]">Country</Label>
            <Select onValueChange={handleCountryChange} value={formData.country}>
              <SelectTrigger className={errors.country ? 'border-[#EF4444]' : ''}>
                <SelectValue placeholder="Select your country" />
              </SelectTrigger>
              <SelectContent>
                {mockCountries.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    <div className="flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-[#4B5563]" />
                      {country.name} ({country.currency})
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.country && <p className="text-[#EF4444] text-sm">{errors.country}</p>}
          </div>

          {formData.currency && (
            <div className="p-3 bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg">
              <p className="text-sm text-[#1E40AF]">
                Default Currency: <strong>{formData.currency}</strong>
              </p>
              <p className="text-xs text-[#4B5563] mt-1">
                All expenses will be converted to this currency
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#111827]">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className={`pl-10 ${errors.password ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.password && <p className="text-[#EF4444] text-sm">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-[#111827]">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className={`pl-10 ${errors.confirmPassword ? 'border-[#EF4444]' : ''}`}
              />
            </div>
            {errors.confirmPassword && <p className="text-[#EF4444] text-sm">{errors.confirmPassword}</p>}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
            disabled={loading}
          >
            {loading ? 'Creating Company...' : 'Create Company'}
          </Button>
        </form>
      </Card>
    </div>
  );
}