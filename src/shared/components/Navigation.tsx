'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavigationProps {
  className?: string;
}

export function Navigation({ className = '' }: NavigationProps) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <nav className={`bg-white border-b border-gray-200 px-6 py-3 ${className}`}>
      <div className="flex items-center space-x-6">
        <Link 
          href="/dashboard" 
          className={`${
            isActive('/dashboard') 
              ? 'text-blue-600 font-medium' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Dashboard
        </Link>
        <Link 
          href="/patients" 
          className={`${
            isActive('/patients') 
              ? 'text-blue-600 font-medium' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Patients
        </Link>
        <Link 
          href="/reports" 
          className={`${
            isActive('/reports') 
              ? 'text-blue-600 font-medium' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Reports
        </Link>
        <Link 
          href="/settings" 
          className={`${
            isActive('/settings') 
              ? 'text-blue-600 font-medium' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Settings
        </Link>
      </div>
    </nav>
  );
}

