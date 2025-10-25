'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  X, 
  CheckCircle, 
  Clock,
  Heart,
  Pill,
  TestTube,
  User,
  Bell,
  BellOff
} from 'lucide-react';
import { ClinicalAlert } from '../../shared/types';

export function ClinicalAlerts() {
  const [alerts, setAlerts] = useState<ClinicalAlert[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  // Mock alerts data
  useEffect(() => {
    const mockAlerts: ClinicalAlert[] = [
      {
        id: '1',
        patientId: '1',
        type: 'allergy',
        severity: 'high',
        message: 'Patient has severe penicillin allergy - avoid all penicillin derivatives',
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        patientId: '1',
        type: 'drug_interaction',
        severity: 'medium',
        message: 'Potential drug interaction between Metformin and Lisinopril',
        isRead: false,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: '3',
        patientId: '2',
        type: 'critical_lab',
        severity: 'critical',
        message: 'Critical lab result: HbA1c > 10% - immediate attention required',
        isRead: true,
        createdAt: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: '4',
        patientId: '3',
        type: 'overdue_visit',
        severity: 'medium',
        message: 'Patient overdue for follow-up visit (2 weeks past due)',
        isRead: false,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: '5',
        patientId: '1',
        type: 'medication_due',
        severity: 'low',
        message: 'Medication refill due: Metformin 500mg',
        isRead: false,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      }
    ];
    
    setAlerts(mockAlerts);
  }, []);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'allergy':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'drug_interaction':
        return <Pill className="h-4 w-4 text-orange-500" />;
      case 'critical_lab':
        return <TestTube className="h-4 w-4 text-red-500" />;
      case 'overdue_visit':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'medication_due':
        return <Heart className="h-4 w-4 text-blue-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">Critical</Badge>;
      case 'high':
        return <Badge variant="destructive" className="bg-orange-100 text-orange-800">High</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800">Low</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const getAlertTypeLabel = (type: string) => {
    switch (type) {
      case 'allergy':
        return 'Allergy Alert';
      case 'drug_interaction':
        return 'Drug Interaction';
      case 'critical_lab':
        return 'Critical Lab Result';
      case 'overdue_visit':
        return 'Overdue Visit';
      case 'medication_due':
        return 'Medication Due';
      default:
        return 'Alert';
    }
  };

  const markAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })));
  };

  const deleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  if (!isVisible || alerts.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <Card className="shadow-lg border-l-4 border-l-red-500">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Bell className="h-5 w-5 text-red-500" />
              <span>Clinical Alerts</span>
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Mark All Read
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVisible(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border ${
                  alert.isRead 
                    ? 'bg-gray-50 border-gray-200' 
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getAlertIcon(alert.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {getAlertTypeLabel(alert.type)}
                      </span>
                      {getSeverityBadge(alert.severity)}
                      {alert.isRead && (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-2">
                      {alert.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(alert.createdAt).toLocaleString()}
                      </span>
                      
                      <div className="flex items-center space-x-1">
                        {!alert.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(alert.id)}
                            className="text-xs h-6 px-2"
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Mark Read
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteAlert(alert.id)}
                          className="text-xs h-6 px-2 text-red-500 hover:text-red-700"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {alerts.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>
                  {unreadCount} unread alert{unreadCount !== 1 ? 's' : ''}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsVisible(false)}
                  className="text-xs"
                >
                  <BellOff className="h-3 w-3 mr-1" />
                  Dismiss
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
