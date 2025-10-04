import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { FlowPayLogo } from './FlowPayLogo';
import { 
  ArrowLeft, 
  Settings, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  CreditCard,
  Users,
  Building2,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SettingsScreenProps {
  user: any;
  company: any;
  onBack: () => void;
}

export function SettingsScreen({ user, company, onBack }: SettingsScreenProps) {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      expenseSubmitted: true,
      expenseApproved: false,
      weeklyReports: true
    },
    general: {
      language: 'en',
      timezone: 'UTC-5',
      currency: company.currency,
      dateFormat: 'MM/DD/YYYY'
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: '30',
      passwordExpiry: '90'
    },
    company: {
      name: company.name,
      email: 'admin@techcorp.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business Ave, Tech City, TC 12345',
      website: 'www.techcorp.com'
    }
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  const handleReset = () => {
    toast.success('Settings reset to default!');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'company', label: 'Company', icon: Building2 }
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[#111827] mb-4">Language & Region</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Language</Label>
            <Select value={settings.general.language}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Timezone</Label>
            <Select value={settings.general.timezone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UTC-8">Pacific (UTC-8)</SelectItem>
                <SelectItem value="UTC-7">Mountain (UTC-7)</SelectItem>
                <SelectItem value="UTC-6">Central (UTC-6)</SelectItem>
                <SelectItem value="UTC-5">Eastern (UTC-5)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Default Currency</Label>
            <Select value={settings.general.currency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD - US Dollar</SelectItem>
                <SelectItem value="EUR">EUR - Euro</SelectItem>
                <SelectItem value="GBP">GBP - British Pound</SelectItem>
                <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Date Format</Label>
            <Select value={settings.general.dateFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h3 className="text-[#111827] mb-4">Theme & Appearance</h3>
        <div className="flex items-center space-x-3">
          <Palette className="w-5 h-5 text-[#4B5563]" />
          <div className="flex-1">
            <p className="text-[#111827]">Dark Mode</p>
            <p className="text-sm text-[#4B5563]">Switch to dark theme</p>
          </div>
          <Switch />
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[#111827] mb-4">Email Notifications</h3>
        <div className="space-y-4">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
            { key: 'expenseSubmitted', label: 'Expense Submitted', desc: 'When an expense is submitted for approval' },
            { key: 'expenseApproved', label: 'Expense Approved/Rejected', desc: 'When your expense status changes' },
            { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Receive weekly expense summary reports' }
          ].map((item) => (
            <div key={item.key} className="flex items-center space-x-3">
              <div className="flex-1">
                <p className="text-[#111827]">{item.label}</p>
                <p className="text-sm text-[#4B5563]">{item.desc}</p>
              </div>
              <Switch 
                checked={settings.notifications[item.key]} 
                onCheckedChange={(checked) => 
                  setSettings(prev => ({
                    ...prev,
                    notifications: { ...prev.notifications, [item.key]: checked }
                  }))
                }
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h3 className="text-[#111827] mb-4">Push Notifications</h3>
        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <p className="text-[#111827]">Push Notifications</p>
            <p className="text-sm text-[#4B5563]">Receive push notifications on your device</p>
          </div>
          <Switch 
            checked={settings.notifications.push}
            onCheckedChange={(checked) => 
              setSettings(prev => ({
                ...prev,
                notifications: { ...prev.notifications, push: checked }
              }))
            }
          />
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[#111827] mb-4">Authentication</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1">
              <p className="text-[#111827]">Two-Factor Authentication</p>
              <p className="text-sm text-[#4B5563]">Add an extra layer of security to your account</p>
            </div>
            <Switch 
              checked={settings.security.twoFactorAuth}
              onCheckedChange={(checked) => 
                setSettings(prev => ({
                  ...prev,
                  security: { ...prev.security, twoFactorAuth: checked }
                }))
              }
            />
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h3 className="text-[#111827] mb-4">Session Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Session Timeout (minutes)</Label>
            <Select value={settings.security.sessionTimeout}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Password Expiry (days)</Label>
            <Select value={settings.security.passwordExpiry}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="60">60 days</SelectItem>
                <SelectItem value="90">90 days</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div>
        <Button variant="outline" className="w-full">
          Change Password
        </Button>
      </div>
    </div>
  );

  const renderCompanySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[#111827] mb-4">Company Information</h3>
        <div className="space-y-4">
          <div>
            <Label>Company Name</Label>
            <Input 
              value={settings.company.name}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                company: { ...prev.company, name: e.target.value }
              }))}
            />
          </div>
          <div>
            <Label>Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input 
                className="pl-10"
                value={settings.company.email}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  company: { ...prev.company, email: e.target.value }
                }))}
              />
            </div>
          </div>
          <div>
            <Label>Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input 
                className="pl-10"
                value={settings.company.phone}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  company: { ...prev.company, phone: e.target.value }
                }))}
              />
            </div>
          </div>
          <div>
            <Label>Address</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-[#4B5563]" />
              <textarea 
                className="w-full pl-10 p-3 border border-[rgba(0,0,0,0.1)] rounded-lg resize-none"
                rows="3"
                value={settings.company.address}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  company: { ...prev.company, address: e.target.value }
                }))}
              />
            </div>
          </div>
          <div>
            <Label>Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
              <Input 
                className="pl-10"
                value={settings.company.website}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  company: { ...prev.company, website: e.target.value }
                }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch(activeTab) {
      case 'general': return renderGeneralSettings();
      case 'notifications': return renderNotificationSettings();
      case 'security': return renderSecuritySettings();
      case 'company': return renderCompanySettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Tabs */}
        <div className="bg-white border border-gray-200 rounded-lg mb-6">
          <div className="flex space-x-8 overflow-x-auto px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#2563EB] text-[#2563EB]'
                      : 'border-transparent text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <Card className="p-6">
            {renderTabContent()}
          </Card>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button 
              onClick={handleSave}
              className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8]"
            >
              Save Changes
            </Button>
            <Button 
              variant="outline" 
              onClick={handleReset}
              className="flex-1"
            >
              Reset to Default
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}