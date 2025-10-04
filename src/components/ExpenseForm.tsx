import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Upload, DollarSign, Calendar, Tag, FileText, Camera, Scan, Loader2, CheckCircle, Edit3 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ExpenseFormProps {
  user: any;
  company: any;
  onBack: () => void;
}

// Mock currencies for dropdown
const currencies = [
  'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'INR', 'SGD', 'HKD', 'CHF'
];

// Mock categories
const categories = [
  'Travel',
  'Meals',
  'Accommodation',
  'Office Supplies',
  'Equipment',
  'Software',
  'Marketing',
  'Training',
  'Entertainment',
  'Other'
];

// Mock exchange rates (would be fetched from ExchangeRate API)
const exchangeRates = {
  'USD': 1,
  'EUR': 0.85,
  'GBP': 0.73,
  'CAD': 1.25,
  'AUD': 1.35,
  'JPY': 110,
  'INR': 75,
  'SGD': 1.35,
  'HKD': 7.8,
  'CHF': 0.92
};

// Mock OCR service - simulates extracting data from receipt images
const mockOCRProcess = async (file: File) => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
  
  // Mock extracted data based on filename or random
  const mockExtractedData = [
    {
      amount: '45.99',
      vendor: 'Starbucks Coffee',
      date: '2024-10-03',
      category: 'Meals',
      description: 'Coffee and breakfast meeting',
      confidence: 95
    },
    {
      amount: '125.50',
      vendor: 'Yellow Cab Co.',
      date: '2024-10-03',
      category: 'Travel',
      description: 'Taxi to client meeting',
      confidence: 88
    },
    {
      amount: '89.99',
      vendor: 'Office Depot',
      date: '2024-10-02',
      category: 'Office Supplies',
      description: 'Printer paper and supplies',
      confidence: 92
    },
    {
      amount: '67.50',
      vendor: 'Downtown Parking',
      date: '2024-10-03',
      category: 'Travel',
      description: 'Parking fees',
      confidence: 85
    }
  ];
  
  return mockExtractedData[Math.floor(Math.random() * mockExtractedData.length)];
};

export function ExpenseForm({ user, company, onBack }: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    amount: '',
    currency: company.currency,
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    receipt: null as File | null
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState(false);
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [isProcessingOCR, setIsProcessingOCR] = useState(false);
  const [ocrData, setOcrData] = useState<any>(null);
  const [showOcrPreview, setShowOcrPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const calculateConvertedAmount = (amount: number, fromCurrency: string, toCurrency: string) => {
    if (fromCurrency === toCurrency) return amount;
    
    const fromRate = exchangeRates[fromCurrency] || 1;
    const toRate = exchangeRates[toCurrency] || 1;
    
    return (amount / fromRate) * toRate;
  };

  const handleAmountChange = (value: string) => {
    setFormData(prev => ({ ...prev, amount: value }));
    
    if (value && !isNaN(parseFloat(value))) {
      const converted = calculateConvertedAmount(
        parseFloat(value), 
        formData.currency, 
        company.currency
      );
      setConvertedAmount(converted);
    } else {
      setConvertedAmount(null);
    }
  };

  const handleCurrencyChange = (currency: string) => {
    setFormData(prev => ({ ...prev, currency }));
    
    if (formData.amount && !isNaN(parseFloat(formData.amount))) {
      const converted = calculateConvertedAmount(
        parseFloat(formData.amount), 
        currency, 
        company.currency
      );
      setConvertedAmount(converted);
    }
  };

  const handleReceiptUpload = async (e: React.ChangeEvent<HTMLInputElement>, fromCamera = false) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, receipt: 'File size must be less than 5MB' }));
        return;
      }
      
      if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
        setErrors(prev => ({ ...prev, receipt: 'Only images and PDF files are allowed' }));
        return;
      }
      
      setFormData(prev => ({ ...prev, receipt: file }));
      setErrors(prev => ({ ...prev, receipt: '' }));
      
      // Process with OCR if it's an image
      if (file.type.startsWith('image/')) {
        await processReceiptWithOCR(file);
      }
    }
  };

  const processReceiptWithOCR = async (file: File) => {
    setIsProcessingOCR(true);
    try {
      toast.info('Processing receipt with OCR...', {
        duration: 2000,
      });
      
      const extractedData = await mockOCRProcess(file);
      setOcrData(extractedData);
      setShowOcrPreview(true);
      
      toast.success(`Receipt processed! Found details with ${extractedData.confidence}% confidence`);
    } catch (error) {
      toast.error('Failed to process receipt. Please enter details manually.');
    } finally {
      setIsProcessingOCR(false);
    }
  };

  const applyOCRData = () => {
    if (ocrData) {
      setFormData(prev => ({
        ...prev,
        amount: ocrData.amount,
        category: ocrData.category,
        description: ocrData.description,
        date: ocrData.date
      }));
      setShowOcrPreview(false);
      setOcrData(null);
      
      // Recalculate conversion if needed
      if (ocrData.amount && !isNaN(parseFloat(ocrData.amount))) {
        const converted = calculateConvertedAmount(
          parseFloat(ocrData.amount), 
          formData.currency, 
          company.currency
        );
        setConvertedAmount(converted);
      }
      
      toast.success('Receipt details applied to form!');
    }
  };

  const handleCameraCapture = () => {
    cameraInputRef.current?.click();
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData.receipt) {
      newErrors.receipt = 'Receipt is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        toast.success('Expense submitted successfully!');
        onBack();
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
    <div className="p-6">
      <div className="max-w-2xl mx-auto">

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-6">
            <div className="space-y-4">
              {/* Amount and Currency */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-[#111827]">Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      className={`pl-10 ${errors.amount ? 'border-[#EF4444]' : ''}`}
                    />
                  </div>
                  {errors.amount && <p className="text-[#EF4444] text-sm">{errors.amount}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency" className="text-[#111827]">Currency</Label>
                  <Select onValueChange={handleCurrencyChange} value={formData.currency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Currency Conversion Display */}
              {convertedAmount !== null && formData.currency !== company.currency && (
                <div className="p-3 bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg">
                  <p className="text-sm text-[#1E40AF]">
                    Converted to {company.currency}: <strong>${convertedAmount.toFixed(2)}</strong>
                  </p>
                  <p className="text-xs text-[#4B5563] mt-1">
                    Exchange rate applied automatically
                  </p>
                </div>
              )}

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category" className="text-[#111827]">Category</Label>
                <Select onValueChange={(value) => handleInputChange('category', value)} value={formData.category}>
                  <SelectTrigger className={errors.category ? 'border-[#EF4444]' : ''}>
                    <SelectValue placeholder="Select expense category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        <div className="flex items-center">
                          <Tag className="w-4 h-4 mr-2 text-[#4B5563]" />
                          {category}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-[#EF4444] text-sm">{errors.category}</p>}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-[#111827]">Description</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-[#4B5563]" />
                  <Textarea
                    id="description"
                    placeholder="Describe your expense..."
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className={`pl-10 resize-none ${errors.description ? 'border-[#EF4444]' : ''}`}
                    rows={3}
                  />
                </div>
                {errors.description && <p className="text-[#EF4444] text-sm">{errors.description}</p>}
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date" className="text-[#111827]">Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className={`pl-10 ${errors.date ? 'border-[#EF4444]' : ''}`}
                  />
                </div>
                {errors.date && <p className="text-[#EF4444] text-sm">{errors.date}</p>}
              </div>
            </div>
          </Card>

          {/* Receipt Upload */}
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-[#111827]">Receipt</Label>
                {isProcessingOCR && (
                  <Badge variant="secondary" className="bg-[#2563EB]/10 text-[#2563EB]">
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Processing OCR...
                  </Badge>
                )}
              </div>
              
              {/* Upload Options */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCameraCapture}
                  className="h-24 flex-col space-y-2 border-2 border-dashed border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB]/5"
                  disabled={isProcessingOCR}
                >
                  <Camera className="w-6 h-6" />
                  <span className="text-sm">Take Photo</span>
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleFileUpload}
                  className="h-24 flex-col space-y-2 border-2 border-dashed border-[#4B5563] text-[#4B5563] hover:bg-gray-50"
                  disabled={isProcessingOCR}
                >
                  <Upload className="w-6 h-6" />
                  <span className="text-sm">Upload File</span>
                </Button>
              </div>

              {/* Hidden file inputs */}
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handleReceiptUpload(e, true)}
                className="hidden"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleReceiptUpload(e, false)}
                className="hidden"
              />

              <div className="text-center">
                <div className="flex items-center space-x-2 justify-center">
                  <Scan className="w-4 h-4 text-[#2563EB]" />
                  <p className="text-sm text-[#2563EB]">
                    Smart OCR will auto-fill details from your receipt
                  </p>
                </div>
                <p className="text-xs text-[#4B5563] mt-1">
                  PNG, JPG, PDF up to 5MB
                </p>
              </div>

              {/* OCR Preview */}
              {showOcrPreview && ocrData && (
                <Card className="p-4 bg-[#F0F9FF] border-[#2563EB] border-2">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                      <div>
                        <h4 className="text-sm font-medium text-[#111827]">OCR Results</h4>
                        <p className="text-xs text-[#4B5563]">Confidence: {ocrData.confidence}%</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-[#22C55E]/10 text-[#22C55E]">
                      {ocrData.vendor}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div>
                      <p className="text-[#4B5563]">Amount</p>
                      <p className="text-[#111827] font-medium">${ocrData.amount}</p>
                    </div>
                    <div>
                      <p className="text-[#4B5563]">Date</p>
                      <p className="text-[#111827] font-medium">{new Date(ocrData.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-[#4B5563]">Category</p>
                      <p className="text-[#111827] font-medium">{ocrData.category}</p>
                    </div>
                    <div>
                      <p className="text-[#4B5563]">Description</p>
                      <p className="text-[#111827] font-medium">{ocrData.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button
                      type="button"
                      onClick={applyOCRData}
                      className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Apply Details
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowOcrPreview(false)}
                      className="flex-1"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Manually
                    </Button>
                  </div>
                </Card>
              )}

              {/* Uploaded File Display */}
              {formData.receipt && (
                <div className="flex items-center space-x-3 p-3 bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg">
                  <div className="flex items-center space-x-3 flex-1">
                    {formData.receipt.type.startsWith('image/') ? (
                      <Camera className="w-5 h-5 text-[#2563EB]" />
                    ) : (
                      <Upload className="w-5 h-5 text-[#2563EB]" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm text-[#111827]">{formData.receipt.name}</p>
                      <div className="flex items-center space-x-2 text-xs text-[#4B5563]">
                        <span>{(formData.receipt.size / 1024).toFixed(1)} KB</span>
                        {formData.receipt.type.startsWith('image/') && (
                          <>
                            <span>•</span>
                            <span className="text-[#2563EB]">OCR Ready</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, receipt: null }));
                      setOcrData(null);
                      setShowOcrPreview(false);
                    }}
                    className="text-[#EF4444] hover:text-[#DC2626]"
                  >
                    Remove
                  </Button>
                </div>
              )}
              
              {errors.receipt && <p className="text-[#EF4444] text-sm">{errors.receipt}</p>}
            </div>
          </Card>

          {/* Submit Button */}
          <Card className="p-6">
            {isProcessingOCR && (
              <div className="mb-4 p-3 bg-[#FEF3C7] border border-[#F59E0B] rounded-lg">
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 text-[#F59E0B] animate-spin" />
                  <p className="text-sm text-[#92400E]">
                    Processing receipt with OCR... Please wait for automatic field completion.
                  </p>
                </div>
              </div>
            )}
            
            <Button 
              type="submit" 
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
              disabled={loading || isProcessingOCR}
            >
              {loading ? 'Submitting...' : 
               isProcessingOCR ? 'Processing Receipt...' : 
               'Submit Expense'}
            </Button>
            
            <p className="text-xs text-[#4B5563] text-center mt-3">
              {isProcessingOCR ? 
                'OCR will auto-fill expense details from your receipt' :
                'Your expense will be sent to your manager for approval'
              }
            </p>
          </Card>
        </form>
      </div>
    </div>
  );
}