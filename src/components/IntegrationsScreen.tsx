import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { FlowPayLogo } from './FlowPayLogo';
import { 
  ArrowLeft, 
  Plug, 
  Check, 
  X,
  ExternalLink,
  Settings,
  Key,
  Globe,
  Building2,
  CreditCard,
  Mail,
  MessageSquare,
  FileText,
  Cloud,
  BarChart3,
  Shield,
  Zap,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface IntegrationsScreenProps {
  user: any;
  company: any;
  onBack: () => void;
}

const mockIntegrations = [
  {
    id: '1',
    name: 'QuickBooks',
    category: 'Accounting',
    description: 'Sync expenses with your accounting software',
    icon: Building2,
    color: 'bg-[#0077C5]',
    connected: true,
    lastSync: '2024-10-04 10:30 AM',
    features: ['Auto-sync expenses', 'Tax categorization', 'Real-time reports'],
    status: 'active'
  },
  {
    id: '2',
    name: 'Slack',
    category: 'Communication',
    description: 'Get expense notifications in Slack channels',
    icon: MessageSquare,
    color: 'bg-[#4A154B]',
    connected: true,
    lastSync: '2024-10-04 09:15 AM',
    features: ['Expense alerts', 'Approval notifications', 'Team updates'],
    status: 'active'
  },
  {
    id: '3',
    name: 'Google Drive',
    category: 'Storage',
    description: 'Store receipts and documents automatically',
    icon: Cloud,
    color: 'bg-[#4285F4]',
    connected: false,
    lastSync: null,
    features: ['Auto-backup receipts', 'Document sync', 'Secure storage'],
    status: 'available'
  },
  {
    id: '4',
    name: 'Salesforce',
    category: 'CRM',
    description: 'Link expenses to customer accounts and projects',
    icon: BarChart3,
    color: 'bg-[#00A1E0]',
    connected: false,
    lastSync: null,
    features: ['Customer linking', 'Project tracking', 'Sales analytics'],
    status: 'available'
  },
  {
    id: '5',
    name: 'Microsoft Outlook',
    category: 'Email',
    description: 'Email receipt processing and notifications',
    icon: Mail,
    color: 'bg-[#0078D4]',
    connected: true,
    lastSync: '2024-10-04 08:45 AM',
    features: ['Receipt scanning', 'Email alerts', 'Calendar integration'],
    status: 'active'
  },
  {
    id: '6',
    name: 'Xero',
    category: 'Accounting',
    description: 'Alternative accounting software integration',
    icon: FileText,
    color: 'bg-[#13B5EA]',
    connected: false,
    lastSync: null,
    features: ['Expense sync', 'Bank reconciliation', 'Financial reports'],
    status: 'available'
  }
];

const mockAPIKeys = [
  { id: '1', name: 'FlowPay API Key', key: 'fp_live_sk_...XY47', created: '2024-09-15', lastUsed: '2024-10-04' },
  { id: '2', name: 'Webhook Endpoint', key: 'https://api.company.com/webhooks/flowpay', created: '2024-09-20', lastUsed: '2024-10-03' }
];

export function IntegrationsScreen({ user, company, onBack }: IntegrationsScreenProps) {
  const [activeTab, setActiveTab] = useState('integrations');
  const [showApiForm, setShowApiForm] = useState(false);
  const [newApiKey, setNewApiKey] = useState({ name: '', description: '' });

  const handleConnect = (integration) => {
    toast.success(`${integration.name} connected successfully!`);
  };

  const handleDisconnect = (integration) => {
    toast.success(`${integration.name} disconnected successfully!`);
  };

  const handleSync = (integration) => {
    toast.success(`Syncing ${integration.name}...`);
  };

  const handleCreateApiKey = () => {
    if (!newApiKey.name) {
      toast.error('Please enter a name for the API key');
      return;
    }
    toast.success('API key created successfully!');
    setNewApiKey({ name: '', description: '' });
    setShowApiForm(false);
  };

  const tabs = [
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'api', label: 'API & Webhooks', icon: Key },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderIntegrations = () => (
    <div className="space-y-6">
      {/* Connected Integrations */}
      <div>
        <h3 className="text-[#111827] mb-4 flex items-center">
          <Check className="w-5 h-5 text-[#22C55E] mr-2" />
          Connected ({mockIntegrations.filter(i => i.connected).length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockIntegrations.filter(integration => integration.connected).map((integration) => {
            const Icon = integration.icon;
            return (
              <Card key={integration.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#111827]">{integration.name}</h4>
                      <Badge variant="secondary" className="mt-1">
                        {integration.category}
                      </Badge>
                    </div>
                  </div>
                  <Badge className="bg-[#22C55E] text-white">
                    Connected
                  </Badge>
                </div>
                
                <p className="text-sm text-[#4B5563] mb-4">{integration.description}</p>
                
                <div className="space-y-2 mb-4">
                  {integration.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-[#4B5563]">
                      <Check className="w-4 h-4 text-[#22C55E] mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                {integration.lastSync && (
                  <p className="text-xs text-[#4B5563] mb-4">
                    Last sync: {integration.lastSync}
                  </p>
                )}
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleSync(integration)}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDisconnect(integration)}
                  >
                    Disconnect
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Available Integrations */}
      <div>
        <h3 className="text-[#111827] mb-4 flex items-center">
          <Plug className="w-5 h-5 text-[#4B5563] mr-2" />
          Available ({mockIntegrations.filter(i => !i.connected).length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockIntegrations.filter(integration => !integration.connected).map((integration) => {
            const Icon = integration.icon;
            return (
              <Card key={integration.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center opacity-60`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#111827]">{integration.name}</h4>
                      <Badge variant="outline" className="mt-1">
                        {integration.category}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-[#4B5563] mb-4">{integration.description}</p>
                
                <div className="space-y-2 mb-4">
                  {integration.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-[#4B5563]">
                      <div className="w-4 h-4 border-2 border-gray-300 rounded mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => handleConnect(integration)}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] flex-1"
                  >
                    Connect
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderApiSettings = () => (
    <div className="space-y-6">
      {/* API Keys */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#111827]">API Keys</h3>
          <Button 
            onClick={() => setShowApiForm(true)}
            className="bg-[#2563EB] hover:bg-[#1D4ED8]"
          >
            <Key className="w-4 h-4 mr-2" />
            Create Key
          </Button>
        </div>

        {showApiForm && (
          <Card className="p-6 mb-4">
            <h4 className="text-[#111827] mb-4">Create New API Key</h4>
            <div className="space-y-4">
              <div>
                <Label>Key Name *</Label>
                <Input
                  placeholder="e.g., Production API Key"
                  value={newApiKey.name}
                  onChange={(e) => setNewApiKey(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Optional description"
                  value={newApiKey.description}
                  onChange={(e) => setNewApiKey(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="flex space-x-3">
                <Button onClick={handleCreateApiKey}>Create Key</Button>
                <Button variant="outline" onClick={() => setShowApiForm(false)}>Cancel</Button>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-4">
          {mockAPIKeys.map((apiKey) => (
            <Card key={apiKey.id} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[#111827]">{apiKey.name}</h4>
                  <p className="text-sm text-[#4B5563] font-mono">{apiKey.key}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-[#4B5563]">
                    <span>Created: {apiKey.created}</span>
                    <span>Last used: {apiKey.lastUsed}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-500 hover:text-red-700">
                    Revoke
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Webhooks */}
      <div>
        <h3 className="text-[#111827] mb-4">Webhooks</h3>
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <Label>Webhook URL</Label>
              <Input
                placeholder="https://your-domain.com/webhooks/flowpay"
                defaultValue="https://api.company.com/webhooks/flowpay"
              />
            </div>
            <div>
              <Label>Events</Label>
              <div className="space-y-2 mt-2">
                {[
                  'expense.created',
                  'expense.approved',
                  'expense.rejected',
                  'user.created',
                  'integration.connected'
                ].map((event) => (
                  <div key={event} className="flex items-center space-x-3">
                    <Switch defaultChecked={event.includes('expense')} />
                    <span className="text-sm text-[#4B5563] font-mono">{event}</span>
                  </div>
                ))}
              </div>
            </div>
            <Button className="bg-[#2563EB] hover:bg-[#1D4ED8]">
              Update Webhook
            </Button>
          </div>
        </Card>
      </div>

      {/* API Documentation */}
      <Card className="p-6 bg-[#F0F9FF] border-[#BFDBFE]">
        <div className="flex items-center space-x-3 mb-4">
          <FileText className="w-5 h-5 text-[#2563EB]" />
          <h3 className="text-[#111827]">API Documentation</h3>
        </div>
        <p className="text-sm text-[#4B5563] mb-4">
          Learn how to integrate FlowPay with your applications using our REST API.
        </p>
        <div className="flex space-x-3">
          <Button variant="outline">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Docs
          </Button>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Download SDK
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-[#111827] mb-4">Integration Settings</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#111827]">Auto-sync Enabled</p>
              <p className="text-sm text-[#4B5563]">Automatically sync data with connected integrations</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#111827]">Real-time Notifications</p>
              <p className="text-sm text-[#4B5563]">Get instant notifications for integration events</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#111827]">Data Validation</p>
              <p className="text-sm text-[#4B5563]">Validate data before syncing to external systems</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#111827]">Error Notifications</p>
              <p className="text-sm text-[#4B5563]">Get notified when integration errors occur</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-[#111827] mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div>
            <Label>IP Whitelist</Label>
            <Input
              placeholder="192.168.1.1, 10.0.0.1"
              defaultValue="192.168.1.100, 10.0.0.50"
            />
            <p className="text-xs text-[#4B5563] mt-1">Comma-separated list of allowed IP addresses</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Switch defaultChecked />
            <div>
              <p className="text-[#111827]">Require HTTPS</p>
              <p className="text-sm text-[#4B5563]">Force all API calls to use HTTPS</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-red-50 border-red-200">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="w-5 h-5 text-red-500" />
          <h3 className="text-red-800">Danger Zone</h3>
        </div>
        <p className="text-sm text-red-700 mb-4">
          These actions will permanently affect your integrations and cannot be undone.
        </p>
        <div className="space-y-3">
          <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
            Disconnect All Integrations
          </Button>
          <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
            Revoke All API Keys
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'integrations': return renderIntegrations();
      case 'api': return renderApiSettings();
      case 'settings': return renderSettings();
      default: return renderIntegrations();
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-[#2563EB]" />
              <span className="text-[#2563EB] text-sm">Connected</span>
            </div>
            <p className="text-[#111827] text-xl">{mockIntegrations.filter(i => i.connected).length}</p>
          </div>
          <div className="bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Key className="w-4 h-4 text-[#2563EB]" />
              <span className="text-[#2563EB] text-sm">API Keys</span>
            </div>
            <p className="text-[#111827] text-xl">{mockAPIKeys.length}</p>
          </div>
          <div className="bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Globe className="w-4 h-4 text-[#2563EB]" />
              <span className="text-[#2563EB] text-sm">Webhooks</span>
            </div>
            <p className="text-[#111827] text-xl">1</p>
          </div>
        </div>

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
          {renderContent()}
        </div>
      </div>
    </div>
  );
}