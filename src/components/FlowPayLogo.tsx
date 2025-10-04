import React from 'react';
import { DollarSign } from 'lucide-react';

interface FlowPayLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  className?: string;
}

export function FlowPayLogo({ size = 'md', showBadge = true, className = '' }: FlowPayLogoProps) {
  const sizeConfig = {
    sm: { container: 'w-8 h-8', svg: 'w-5 h-5', badge: 'w-3 h-3', badgeIcon: 'w-2 h-2' },
    md: { container: 'w-12 h-12', svg: 'w-8 h-8', badge: 'w-4 h-4', badgeIcon: 'w-2.5 h-2.5' },
    lg: { container: 'w-16 h-16', svg: 'w-10 h-10', badge: 'w-6 h-6', badgeIcon: 'w-3 h-3' }
  };

  const config = sizeConfig[size];

  return (
    <div className={`relative ${className}`}>
      <div className={`${config.container} bg-[#2563EB] rounded-xl flex items-center justify-center`}>
        {/* FlowPay Logo SVG */}
        <svg 
          width={config.svg.split(' ')[0].slice(2)} 
          height={config.svg.split(' ')[1].slice(2)}
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-white"
        >
          {/* Letter F - Made bigger and bolder */}
          <path 
            d="M6 4h20v4h-15v7h12v4h-12v13h-5V4z" 
            fill="currentColor"
          />
          {/* Flow lines - Adjusted to complement bigger F */}
          <path 
            d="M24 14c3 0 6 1.5 6 4.5s-3 4.5-6 4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path 
            d="M24 26c4 0 8-2 8-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
      
      {/* Dollar badge */}
      {showBadge && (
        <div className={`absolute -top-1 -right-1 ${config.badge} bg-[#FACC15] rounded-full flex items-center justify-center`}>
          <DollarSign className={`${config.badgeIcon} text-white`} />
        </div>
      )}
    </div>
  );
}