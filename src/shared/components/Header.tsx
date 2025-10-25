'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PatientRegistration } from '../../features/patients/components/PatientRegistration';
import { Search, Filter } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showSearch?: boolean;
  showPatientRegistration?: boolean;
}

export function Header({ 
  title, 
  subtitle, 
  showSearch = true, 
  showPatientRegistration = true 
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {subtitle && (
              <span className="text-gray-500">• {subtitle}</span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {showSearch && (
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search patients..."
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
          {showSearch && (
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          )}
          {showPatientRegistration && <PatientRegistration />}
        </div>
      </div>
    </header>
  );
}

