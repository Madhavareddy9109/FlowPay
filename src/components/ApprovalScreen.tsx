import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  ArrowLeft, 
  CheckCircle,
  XCircle,
  Calendar,
  DollarSign,
  Tag,
  Receipt,
  User,
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ApprovalScreenProps {
  user: any;
  expense: any;
  onBack: () => void;
}

// Mock expense for approval (in real app, this would be passed as prop)
const mockExpense = {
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
  receiptUrl: 'https://images.unsplash.com/photo-1554224155-cfa08c2a758f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHJlY2VpcHQlMjBpbnZvaWNlJTIwZG9jdW1lbnR8ZW58MXx8fHwxNzU5NTQ4NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  submittedAt: '2024-10-03T14:30:00Z',
  status: 'pending',
  department: 'Sales',
  project: 'ABC Corp Deal',
  businessJustification: 'Essential travel for closing major client deal worth $50K ARR'
};

export function ApprovalScreen({ user, expense = mockExpense, onBack }: ApprovalScreenProps) {
  const [comment, setComment] = useState('');
  const [showFullReceipt, setShowFullReceipt] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleApprove = async () => {
    setProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Expense approved successfully!');
      onBack();
      setProcessing(false);
    }, 1000);
  };

  const handleReject = async () => {
    if (!comment.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    
    setProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Expense rejected with feedback');
      onBack();
      setProcessing(false);
    }, 1000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Employee Info */}
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={expense.employeeAvatar} alt={expense.employeeName} />
              <AvatarFallback>{expense.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-[#111827]">{expense.employeeName}</h3>
              <p className="text-[#4B5563] text-sm">{expense.employeeEmail}</p>
              <div className="flex items-center space-x-3 mt-1">
                <Badge variant="outline" className="text-xs">
                  {expense.department}
                </Badge>
                <span className="text-xs text-[#4B5563]">•</span>
                <span className="text-xs text-[#4B5563]">{expense.project}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Expense Details */}
        <Card className="p-6">
          <h3 className="text-[#111827] mb-4">Expense Details</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-[#4B5563]" />
                <div>
                  <p className="text-[#111827]">Amount</p>
                  <p className="text-sm text-[#4B5563]">
                    {expense.originalCurrency !== expense.currency && (
                      <span>{expense.originalAmount} {expense.originalCurrency} → </span>
                    )}
                    {expense.amount} {expense.currency}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#111827]">${expense.amount.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-[#4B5563]" />
              <div>
                <p className="text-[#111827]">Date</p>
                <p className="text-sm text-[#4B5563]">{formatDate(expense.date)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Tag className="w-5 h-5 text-[#4B5563]" />
              <div>
                <p className="text-[#111827]">Category</p>
                <p className="text-sm text-[#4B5563]">{expense.category}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[#111827]">Description</p>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                {expense.description}
              </p>
            </div>

            {expense.businessJustification && (
              <div className="space-y-2">
                <p className="text-[#111827]">Business Justification</p>
                <div className="p-3 bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg">
                  <p className="text-[#1E40AF] text-sm">{expense.businessJustification}</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Receipt */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#111827]">Receipt</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowFullReceipt(!showFullReceipt)}
            >
              <Receipt className="w-4 h-4 mr-1" />
              {showFullReceipt ? 'Hide' : 'View Full'}
            </Button>
          </div>
          
          <div className="border border-[#E5E7EB] rounded-lg overflow-hidden">
            <img 
              src={expense.receiptUrl} 
              alt="Receipt" 
              className={`w-full ${showFullReceipt ? 'h-auto' : 'h-48'} object-cover`}
            />
          </div>
        </Card>

        {/* Risk Assessment */}
        <Card className="p-4 bg-[#FFFBEB] border-[#FED7AA]">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-[#92400E] mb-1">Approval Guidelines</h4>
              <ul className="text-sm text-[#92400E] space-y-1">
                <li>• Verify receipt matches expense details</li>
                <li>• Ensure business purpose is clear</li>
                <li>• Check if amount is reasonable for category</li>
                <li>• Confirm expense date is within policy</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Comments */}
        <Card className="p-6">
          <Label htmlFor="comment" className="text-[#111827] mb-3 block">
            Comments (Optional)
          </Label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#4B5563]" />
            <Textarea
              id="comment"
              placeholder="Add a comment about this expense..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="pl-10 resize-none"
              rows={4}
            />
          </div>
          <p className="text-xs text-[#4B5563] mt-2">
            Comments will be visible to the employee
          </p>
        </Card>

        {/* Action Buttons */}
        <Card className="p-6">
          <div className="space-y-3">
            <Button 
              onClick={handleApprove}
              disabled={processing}
              className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              {processing ? 'Approving...' : 'Approve Expense'}
            </Button>
            
            <Button 
              onClick={handleReject}
              disabled={processing}
              variant="outline"
              className="w-full border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444] hover:text-white"
            >
              <XCircle className="w-4 h-4 mr-2" />
              {processing ? 'Rejecting...' : 'Reject Expense'}
            </Button>
          </div>
          
          <p className="text-xs text-[#4B5563] text-center mt-4">
            Employee will be notified of your decision via email
          </p>
        </Card>
      </div>
    </div>
  );
}