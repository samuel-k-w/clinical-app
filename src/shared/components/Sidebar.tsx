'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Stethoscope, 
  FileText, 
  Activity, 
  Settings,
  Menu,
  X,
  User,
  Heart,
  BarChart3,
  Calendar,
  Bell,
  Search,
  Plus
} from 'lucide-react';
import { PatientRegistration } from '../../features/patients/components/PatientRegistration';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className = '' }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(true); // Start collapsed by default
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Activity,
      description: 'Overview and quick access'
    },
    {
      name: 'Patients',
      href: '/patients',
      icon: Users,
      description: 'Patient management'
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: FileText,
      description: 'Analytics and reports'
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
      description: 'System configuration'
    }
  ];

  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col h-screen ${isCollapsed ? 'w-16' : 'w-48'} ${className}`}>
      {/* Header */}
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-6 w-6 text-blue-600" />
              <div>
                <h1 className="text-sm font-bold text-gray-900">Clinical EMR</h1>
                <p className="text-xs text-gray-500">Bahmni</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-6 w-6"
          >
            {isCollapsed ? <Menu className="h-3 w-3" /> : <X className="h-3 w-3" />}
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      {!isCollapsed && (
        <div className="p-2 border-b border-gray-200">
          <PatientRegistration />
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-2 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive(item.href) ? 'default' : 'ghost'}
                className={`w-full justify-start h-10 ${
                  isCollapsed ? 'px-2' : 'px-3'
                }`}
              >
                <Icon className={`h-4 w-4 ${isCollapsed ? '' : 'mr-2'}`} />
                {!isCollapsed && (
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{item.name}</div>
                  </div>
                )}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Quick Stats */}
      {!isCollapsed && (
        <div className="p-2 border-t border-gray-200">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Active</span>
              <span className="font-semibold text-blue-600">24</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Today</span>
              <span className="font-semibold text-green-600">8</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Pending</span>
              <span className="font-semibold text-orange-600">3</span>
            </div>
          </div>
        </div>
      )}

      {/* User Info */}
      <div className="p-2 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-3 w-3 text-blue-600" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">
                Dr. John Smith
              </p>
              <p className="text-xs text-gray-500 truncate">
                General Medicine
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
