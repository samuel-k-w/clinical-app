'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download, 
  Calendar, 
  Users, 
  Activity,
  TrendingUp,
  BarChart3,
  PieChart,
  Filter,
  Search,
  RefreshCw
} from 'lucide-react';

export function ReportsModule() {
  const [selectedReport, setSelectedReport] = useState('clinical');
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  // Mock report data
  const clinicalReports = [
    {
      id: '1',
      name: 'Patient Summary Report',
      description: 'Comprehensive patient summary with demographics, diagnoses, and treatments',
      category: 'Clinical',
      lastGenerated: '2024-01-15',
      recordCount: 1250
    },
    {
      id: '2',
      name: 'Diagnosis Report',
      description: 'Report of all diagnoses by ICD-10 codes with frequency',
      category: 'Clinical',
      lastGenerated: '2024-01-14',
      recordCount: 3420
    },
    {
      id: '3',
      name: 'Medication Report',
      description: 'List of all prescribed medications with dosages and frequencies',
      category: 'Clinical',
      lastGenerated: '2024-01-13',
      recordCount: 2100
    },
    {
      id: '4',
      name: 'Lab Results Report',
      description: 'Laboratory test results with normal ranges and abnormal values',
      category: 'Clinical',
      lastGenerated: '2024-01-12',
      recordCount: 4500
    }
  ];

  const operationalReports = [
    {
      id: '5',
      name: 'Patient Registration Report',
      description: 'Daily, weekly, and monthly patient registration statistics',
      category: 'Operational',
      lastGenerated: '2024-01-15',
      recordCount: 850
    },
    {
      id: '6',
      name: 'Consultation Report',
      description: 'Number of consultations by provider and department',
      category: 'Operational',
      lastGenerated: '2024-01-14',
      recordCount: 1200
    },
    {
      id: '7',
      name: 'Provider Workload Report',
      description: 'Provider productivity and patient load analysis',
      category: 'Operational',
      lastGenerated: '2024-01-13',
      recordCount: 45
    },
    {
      id: '8',
      name: 'Revenue Report',
      description: 'Financial reports including billing and payments',
      category: 'Operational',
      lastGenerated: '2024-01-12',
      recordCount: 3200
    }
  ];

  const publicHealthReports = [
    {
      id: '9',
      name: 'Disease Surveillance Report',
      description: 'Notifiable diseases and public health indicators',
      category: 'Public Health',
      lastGenerated: '2024-01-15',
      recordCount: 150
    },
    {
      id: '10',
      name: 'Immunization Report',
      description: 'Vaccination coverage and immunization schedules',
      category: 'Public Health',
      lastGenerated: '2024-01-14',
      recordCount: 2800
    },
    {
      id: '11',
      name: 'Maternal Health Report',
      description: 'Prenatal care, delivery, and postnatal statistics',
      category: 'Public Health',
      lastGenerated: '2024-01-13',
      recordCount: 450
    },
    {
      id: '12',
      name: 'Child Health Report',
      description: 'Pediatric care and growth monitoring statistics',
      category: 'Public Health',
      lastGenerated: '2024-01-12',
      recordCount: 1200
    }
  ];

  const getReportIcon = (category: string) => {
    switch (category) {
      case 'Clinical':
        return <Activity className="h-4 w-4" />;
      case 'Operational':
        return <BarChart3 className="h-4 w-4" />;
      case 'Public Health':
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getReportBadge = (category: string) => {
    switch (category) {
      case 'Clinical':
        return <Badge variant="default" className="bg-blue-100 text-blue-800">Clinical</Badge>;
      case 'Operational':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Operational</Badge>;
      case 'Public Health':
        return <Badge variant="outline" className="bg-purple-100 text-purple-800">Public Health</Badge>;
      default:
        return <Badge variant="outline">{category}</Badge>;
    }
  };

  const handleGenerateReport = (reportId: string) => {
    console.log(`Generating report: ${reportId}`);
    // In a real application, this would trigger report generation
  };

  const handleDownloadReport = (reportId: string) => {
    console.log(`Downloading report: ${reportId}`);
    // In a real application, this would download the report
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Reports & Analytics</h2>
            <p className="text-sm text-gray-500">
              Generate clinical, operational, and public health reports
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <Input
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                className="w-32"
              />
              <span className="text-gray-400">to</span>
              <Input
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                className="w-32"
              />
            </div>
            
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            
            <Button size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          <Tabs value={selectedReport} onValueChange={setSelectedReport} className="h-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="clinical">Clinical Reports</TabsTrigger>
              <TabsTrigger value="operational">Operational Reports</TabsTrigger>
              <TabsTrigger value="public-health">Public Health</TabsTrigger>
            </TabsList>

            <TabsContent value="clinical" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {clinicalReports.map((report) => (
                  <Card key={report.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getReportIcon(report.category)}
                          <CardTitle className="text-lg">{report.name}</CardTitle>
                        </div>
                        {getReportBadge(report.category)}
                      </div>
                      <p className="text-sm text-gray-600">{report.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Records:</span>
                          <span className="font-medium">{report.recordCount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Last Generated:</span>
                          <span className="font-medium">{report.lastGenerated}</span>
                        </div>
                        <div className="flex space-x-2 pt-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleGenerateReport(report.id)}
                            className="flex-1"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Generate
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadReport(report.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="operational" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {operationalReports.map((report) => (
                  <Card key={report.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getReportIcon(report.category)}
                          <CardTitle className="text-lg">{report.name}</CardTitle>
                        </div>
                        {getReportBadge(report.category)}
                      </div>
                      <p className="text-sm text-gray-600">{report.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Records:</span>
                          <span className="font-medium">{report.recordCount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Last Generated:</span>
                          <span className="font-medium">{report.lastGenerated}</span>
                        </div>
                        <div className="flex space-x-2 pt-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleGenerateReport(report.id)}
                            className="flex-1"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Generate
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadReport(report.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="public-health" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {publicHealthReports.map((report) => (
                  <Card key={report.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getReportIcon(report.category)}
                          <CardTitle className="text-lg">{report.name}</CardTitle>
                        </div>
                        {getReportBadge(report.category)}
                      </div>
                      <p className="text-sm text-gray-600">{report.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Records:</span>
                          <span className="font-medium">{report.recordCount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Last Generated:</span>
                          <span className="font-medium">{report.lastGenerated}</span>
                        </div>
                        <div className="flex space-x-2 pt-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleGenerateReport(report.id)}
                            className="flex-1"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Generate
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadReport(report.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
