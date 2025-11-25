'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download } from 'lucide-react';
import { getAuthCookie } from '@/lib/auth';
import { LoadingCard } from '@/components/loading-spinner';
import { showToast } from '@/lib/toast';
import { DashboardHeader } from '@/components/shared/dashboard-header';
import {
  SuperadminOverviewTab,
  SuperadminOrganizationsTab,
  SuperadminProjectsTab,
  SuperadminIssuesTab,
  SuperadminAnalyticsTab,
} from '@/components/dashboard';
import { StatusDistributionChart } from '@/components/shared/status-distribution-chart';
import { OrganizationDetailsModal } from '@/components/organization';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { useOrganizationStore, useProjectStore, useIssueStore } from '@/stores';
import { Organization } from '@/types/organization';

const dashboardData = {
  organizations: 24,
  projects: 156,
  vulnerabilities: 489,
  slaBreached: 12,
  resolvedToday: 28,
  avgMttr: '4.2 days',
};

const trendData = [
  { month: 'Jan', vulnerabilities: 120, resolved: 85, critical: 15 },
  { month: 'Feb', vulnerabilities: 145, resolved: 102, critical: 18 },
  { month: 'Mar', vulnerabilities: 110, resolved: 95, critical: 12 },
  { month: 'Apr', vulnerabilities: 165, resolved: 128, critical: 22 },
  { month: 'May', vulnerabilities: 140, resolved: 115, critical: 16 },
  { month: 'Jun', vulnerabilities: 125, resolved: 108, critical: 14 },
];

const severityData = [
  { name: 'Critical', value: 24, color: '#ef4444' },
  { name: 'High', value: 45, color: '#f97316' },
  { name: 'Medium', value: 112, color: '#eab308' },
  { name: 'Low', value: 308, color: '#3b82f6' },
];

const recentActivity = [
  { id: 1, type: 'vulnerability', message: 'Critical SQL Injection found in API Gateway', time: '2 hours ago', severity: 'critical' as const },
  { id: 2, type: 'project', message: 'New project "Mobile Banking App" created', time: '5 hours ago', severity: 'info' as const },
  { id: 3, type: 'resolved', message: 'CSRF vulnerability verified and closed', time: '1 day ago', severity: 'success' as const },
  { id: 4, type: 'sla', message: 'SLA breach alert for XSS in Dashboard', time: '1 day ago', severity: 'warning' as const },
  { id: 5, type: 'organization', message: 'New organization "Finance Corp" added', time: '2 days ago', severity: 'info' as const },
  { id: 6, type: 'resolved', message: 'XSS vulnerability fixed in Payment Gateway', time: '3 days ago', severity: 'success' as const },
  { id: 7, type: 'record', message: 'New record added to vulnerability database', time: '1 hour ago', severity: 'info' as const },
];

const organizationStats = [
  { name: 'Tech Corp', projects: 12, vulnerabilities: 45, users: 24 },
  { name: 'Finance Inc', projects: 8, vulnerabilities: 32, users: 18 },
  { name: 'Healthcare Plus', projects: 5, vulnerabilities: 18, users: 12 },
  { name: 'Retail Solutions', projects: 3, vulnerabilities: 8, users: 8 },
];

const initialOrganizations = [
  {
    id: '1',
    name: 'Tech Corp',
    slug: 'techcorp',
    projects: 12,
    users: 24,
    vulnerabilities: 45,
    status: 'active' as const,
    createdAt: '2024-01-15',
    industry: 'Technology',
    contact: {
      email: 'contact@techcorp.com',
      phone: '+1 (555) 123-4567',
      website: 'https://techcorp.com',
    },
    description: 'Leading technology solutions provider specializing in enterprise software and cloud services.',
    address: '123 Tech Street, San Francisco, CA 94105',
  },
  {
    id: '2',
    name: 'Finance Inc',
    slug: 'financeinc',
    projects: 8,
    users: 18,
    vulnerabilities: 32,
    status: 'active' as const,
    createdAt: '2024-02-20',
    industry: 'Financial Services',
    contact: {
      email: 'info@financeinc.com',
      phone: '+1 (555) 234-5678',
      website: 'https://financeinc.com',
    },
    description: 'Financial services company providing banking and investment solutions.',
    address: '456 Finance Avenue, New York, NY 10001',
  },
  {
    id: '3',
    name: 'Healthcare Plus',
    slug: 'healthplus',
    projects: 5,
    users: 12,
    vulnerabilities: 18,
    status: 'active' as const,
    createdAt: '2024-03-10',
    industry: 'Healthcare',
    contact: {
      email: 'support@healthplus.com',
      phone: '+1 (555) 345-6789',
      website: 'https://healthplus.com',
    },
    description: 'Healthcare technology company focused on patient management systems.',
    address: '789 Health Boulevard, Boston, MA 02115',
  },
  {
    id: '4',
    name: 'Retail Solutions',
    slug: 'retail',
    projects: 3,
    users: 8,
    vulnerabilities: 8,
    status: 'inactive' as const,
    createdAt: '2024-01-05',
    industry: 'Retail',
    contact: {
      email: 'hello@retailsolutions.com',
      phone: '+1 (555) 456-7890',
      website: 'https://retailsolutions.com',
    },
    description: 'Retail management solutions for modern e-commerce platforms.',
    address: '321 Retail Drive, Chicago, IL 60601',
  },
  {
    id: '5',
    name: 'Finance Corp',
    slug: 'financecorp',
    projects: 6,
    users: 15,
    vulnerabilities: 22,
    status: 'active' as const,
    createdAt: '2024-04-01',
    industry: 'Financial Services',
    contact: {
      email: 'contact@financecorp.com',
      phone: '+1 (555) 567-8901',
      website: 'https://financecorp.com',
    },
    description: 'Corporate finance and investment management services.',
    address: '654 Corporate Plaza, Los Angeles, CA 90001',
  },
];

// Projects and issues will be fetched from stores

const mttrData = [
  { month: 'Jan', mttr: 5.2, target: 3 },
  { month: 'Feb', mttr: 4.8, target: 3 },
  { month: 'Mar', mttr: 4.1, target: 3 },
  { month: 'Apr', mttr: 3.5, target: 3 },
  { month: 'May', mttr: 3.2, target: 3 },
  { month: 'Jun', mttr: 3.0, target: 3 },
];

const slaData = [
  { week: 'W1', breaches: 8, compliant: 32 },
  { week: 'W2', breaches: 6, compliant: 34 },
  { week: 'W3', breaches: 4, compliant: 36 },
  { week: 'W4', breaches: 2, compliant: 38 },
];

const reopenData = [
  { month: 'Jan', reopens: 8 },
  { month: 'Feb', reopens: 6 },
  { month: 'Mar', reopens: 4 },
  { month: 'Apr', reopens: 3 },
  { month: 'May', reopens: 2 },
  { month: 'Jun', reopens: 1 },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const { organizations, selectedOrganization, setSelectedOrganization } = useOrganizationStore();
  const { projects } = useProjectStore();
  const { issues } = useIssueStore();
  
  // Convert projects to the format expected by SuperadminProjectsTab
  const projectsForTab = projects.map(p => ({
    id: p.id,
    name: p.name,
    organization: p.organizationName || 'Unknown',
    status: p.status === 'completed' ? 'completed' as const : p.status === 'in-progress' ? 'active' as const : 'active' as const,
    vulnerabilities: p.issues,
    critical: 0, // Would come from issues
    progress: p.progress,
    lastUpdated: p.endDate,
  }));
  
  // Convert issues to the format expected by SuperadminIssuesTab
  const issuesForTab = issues.slice(0, 5).map(i => ({
    id: i.id,
    name: i.title,
    severity: i.severity.charAt(0).toUpperCase() + i.severity.slice(1) as 'Critical' | 'High' | 'Medium' | 'Low',
    status: i.status.charAt(0).toUpperCase() + i.status.slice(1).replace('-', ' ') as 'Open' | 'In-Progress' | 'Fixed' | 'Retest',
    project: i.project,
    organization: i.organization || 'Unknown',
    dueDate: i.dueDate,
  }));

  // Calculate status distribution from issues
  const statusCounts = issues.reduce((acc, issue) => {
    const status = issue.status.charAt(0).toUpperCase() + issue.status.slice(1).replace(/-/g, ' ');
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusColors: Record<string, string> = {
    'Open': '#ef4444',
    'Assigned': '#f97316',
    'In progress': '#eab308',
    'Fixed': '#3b82f6',
    'Retest': '#8b5cf6',
    'Verified': '#10b981',
    'Reopened': '#f59e0b',
    'Closed': '#6b7280',
  };

  const statusDistributionData = Object.entries(statusCounts).map(([name, value]) => ({
    name,
    value,
    color: statusColors[name] || '#8884d8',
  }));
  
  // Initialize organizations if empty
  useEffect(() => {
    if (organizations.length === 0) {
      useOrganizationStore.getState().setOrganizations(initialOrganizations);
    }
  }, [organizations.length]);

  useEffect(() => {
    const checkAuthAndLoadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const auth = getAuthCookie();
        if (!auth) {
          router.replace('/auth/login');
          return;
        }

        const role = auth.role;
        if (role !== 'superadmin') {
          if (role === 'admin') router.replace('/admin');
          else if (role === 'tester') router.replace('/tester');
          else if (role === 'developer') router.replace('/developer');
          else if (role === 'client') router.replace('/client');
          else router.replace('/auth/login');
          return;
        }

        setIsAuthorized(true);

        // Simulate data loading
        await new Promise((resolve) => setTimeout(resolve, 600));
        
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard';
        setError(errorMessage);
        showToast.error('Error loading dashboard', errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthAndLoadData();
  }, [router]);

  const handleGenerateReport = async (format: 'pdf' | 'csv' = 'pdf') => {
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading(`Generating ${format.toUpperCase()} report...`);
      
      // Collect all dashboard data
      const reportData = {
        generatedAt: new Date().toISOString(),
        metrics: dashboardData,
        organizations: organizations,
        projects: projectsForTab,
        issues: issuesForTab,
        trends: trendData,
        severity: severityData,
        organizationStats: organizationStats,
        analytics: {
          mttr: mttrData,
          sla: slaData,
          reopen: reopenData,
        },
      };

      if (format === 'pdf') {
        try {
          // Generate PDF report
          const { jsPDF } = await import('jspdf');
          const doc = new jsPDF();
        
        let yPos = 20;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 20;
        const lineHeight = 7;
        
        // Helper function to add new page if needed
        const checkNewPage = (requiredSpace: number = lineHeight) => {
          if (yPos + requiredSpace > pageHeight - margin) {
            doc.addPage();
            yPos = margin;
            return true;
          }
          return false;
        };
        
        // Title
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('Superadmin Dashboard Report', margin, yPos);
        yPos += 10;
        
        // Date
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated: ${new Date().toLocaleString()}`, margin, yPos);
        yPos += 15;
        
        // Metrics Section
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Metrics Overview', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const metrics = [
          ['Organizations', reportData.metrics.organizations.toString()],
          ['Projects', reportData.metrics.projects.toString()],
          ['Vulnerabilities', reportData.metrics.vulnerabilities.toString()],
          ['SLA Breached', reportData.metrics.slaBreached.toString()],
          ['Resolved Today', (reportData.metrics.resolvedToday || 0).toString()],
          ['Avg MTTR', reportData.metrics.avgMttr || 'N/A'],
        ];
        
        metrics.forEach(([label, value]) => {
          checkNewPage();
          doc.text(`${label}:`, margin, yPos);
          doc.text(value, margin + 80, yPos);
          yPos += lineHeight;
        });
        yPos += 5;
        
        // Organizations Section
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Organizations', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Name', margin, yPos);
        doc.text('Projects', margin + 60, yPos);
        doc.text('Users', margin + 90, yPos);
        doc.text('Vulns', margin + 115, yPos);
        doc.text('Status', margin + 135, yPos);
        yPos += lineHeight;
        doc.line(margin, yPos - 2, pageWidth - margin, yPos - 2);
        yPos += 3;
        
        organizations.slice(0, 10).forEach(org => {
          checkNewPage();
          doc.setFontSize(9);
          doc.text(org.name.substring(0, 25), margin, yPos);
          doc.text(org.projects.toString(), margin + 60, yPos);
          doc.text(org.users.toString(), margin + 90, yPos);
          doc.text(org.vulnerabilities.toString(), margin + 115, yPos);
          doc.text(org.status, margin + 135, yPos);
          yPos += lineHeight;
        });
        yPos += 5;
        
        // Projects Section
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Projects', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Name', margin, yPos);
        doc.text('Organization', margin + 60, yPos);
        doc.text('Status', margin + 120, yPos);
        doc.text('Progress', margin + 150, yPos);
        yPos += lineHeight;
        doc.line(margin, yPos - 2, pageWidth - margin, yPos - 2);
        yPos += 3;
        
        projectsForTab.slice(0, 10).forEach(project => {
          checkNewPage();
          doc.setFontSize(9);
          doc.text(project.name.substring(0, 20), margin, yPos);
          doc.text(project.organization.substring(0, 15), margin + 60, yPos);
          doc.text(project.status, margin + 120, yPos);
          doc.text(`${project.progress}%`, margin + 150, yPos);
          yPos += lineHeight;
        });
        yPos += 5;
        
        // Issues Section
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Recent Issues', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Title', margin, yPos);
        doc.text('Severity', margin + 100, yPos);
        doc.text('Status', margin + 140, yPos);
        yPos += lineHeight;
        doc.line(margin, yPos - 2, pageWidth - margin, yPos - 2);
        yPos += 3;
        
        issuesForTab.forEach(issue => {
          checkNewPage();
          doc.setFontSize(9);
          doc.text(issue.name.substring(0, 35), margin, yPos);
          doc.text(issue.severity, margin + 100, yPos);
          doc.text(issue.status, margin + 140, yPos);
          yPos += lineHeight;
        });
        yPos += 5;
        
        // Severity Distribution
        checkNewPage(15);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Severity Distribution', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        severityData.forEach(sev => {
          checkNewPage();
          doc.text(`${sev.name}:`, margin, yPos);
          doc.text(sev.value.toString(), margin + 50, yPos);
          yPos += lineHeight;
        });
        
          // Save PDF - use doc.save() which automatically triggers download
          const filename = `dashboard-report-${new Date().toISOString().split('T')[0]}.pdf`;
          
          // Method 1: Try direct save (most reliable)
          try {
            doc.save(filename);
            showToast.dismiss(loadingToastId);
            showToast.success('PDF Report Generated', 'Dashboard report downloaded successfully');
            return;
          } catch (saveError) {
            // Method 2: Fallback to blob download
            console.warn('Direct save failed, using blob method:', saveError);
            const pdfBlob = doc.output('blob');
            const url = URL.createObjectURL(pdfBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            link.style.display = 'none';
            
            document.body.appendChild(link);
            link.click();
            
            // Clean up
            setTimeout(() => {
              if (document.body.contains(link)) {
                document.body.removeChild(link);
              }
              URL.revokeObjectURL(url);
            }, 100);
            
            showToast.dismiss(loadingToastId);
            showToast.success('PDF Report Generated', 'Dashboard report downloaded successfully');
            return;
          }
        } catch (pdfError) {
          console.error('PDF generation error:', pdfError);
          showToast.dismiss(loadingToastId);
          showToast.error('PDF Generation Failed', pdfError instanceof Error ? pdfError.message : 'Failed to generate PDF. Trying CSV format...');
          // Fallback to CSV if PDF fails
          format = 'csv';
        }
      }
      
      // CSV generation (existing code)

      // Generate CSV report
      const csvRows: string[] = [];
      
      // Header
      csvRows.push('Superadmin Dashboard Report');
      csvRows.push(`Generated: ${new Date().toLocaleString()}`);
      csvRows.push('');
      
      // Metrics Section
      csvRows.push('=== METRICS ===');
      csvRows.push('Metric,Value');
      csvRows.push(`Organizations,${reportData.metrics.organizations}`);
      csvRows.push(`Projects,${reportData.metrics.projects}`);
      csvRows.push(`Vulnerabilities,${reportData.metrics.vulnerabilities}`);
      csvRows.push(`SLA Breached,${reportData.metrics.slaBreached}`);
      csvRows.push(`Resolved Today,${reportData.metrics.resolvedToday || 0}`);
      csvRows.push(`Avg MTTR,${reportData.metrics.avgMttr || 'N/A'}`);
      csvRows.push('');
      
      // Organizations Section
      csvRows.push('=== ORGANIZATIONS ===');
      csvRows.push('Name,Projects,Users,Vulnerabilities,Status,Industry');
      organizations.forEach(org => {
        csvRows.push(`"${org.name}",${org.projects},${org.users},${org.vulnerabilities},${org.status},${org.industry || 'N/A'}`);
      });
      csvRows.push('');
      
      // Projects Section
      csvRows.push('=== PROJECTS ===');
      csvRows.push('Name,Organization,Status,Vulnerabilities,Progress');
      projectsForTab.forEach(project => {
        csvRows.push(`"${project.name}","${project.organization}",${project.status},${project.vulnerabilities},${project.progress}%`);
      });
      csvRows.push('');
      
      // Issues Section
      csvRows.push('=== RECENT ISSUES ===');
      csvRows.push('Title,Severity,Status,Project,Organization,Due Date');
      issuesForTab.forEach(issue => {
        csvRows.push(`"${issue.name}",${issue.severity},${issue.status},"${issue.project}","${issue.organization}",${issue.dueDate || 'N/A'}`);
      });
      csvRows.push('');
      
      // Severity Distribution
      csvRows.push('=== SEVERITY DISTRIBUTION ===');
      csvRows.push('Severity,Count');
      severityData.forEach(sev => {
        csvRows.push(`${sev.name},${sev.value}`);
      });
      csvRows.push('');
      
      // Trends Section
      csvRows.push('=== VULNERABILITY TRENDS ===');
      csvRows.push('Month,Vulnerabilities,Resolved,Critical');
      trendData.forEach(trend => {
        csvRows.push(`${trend.month},${trend.vulnerabilities},${trend.resolved},${trend.critical}`);
      });
      csvRows.push('');
      
      // Analytics Section
      csvRows.push('=== ANALYTICS ===');
      csvRows.push('MTTR Trend:');
      csvRows.push('Month,MTTR,Target');
      mttrData.forEach(data => {
        csvRows.push(`${data.month},${data.mttr},${data.target}`);
      });
      csvRows.push('');
      csvRows.push('SLA Compliance:');
      csvRows.push('Week,Compliant,Breaches');
      slaData.forEach(data => {
        csvRows.push(`${data.week},${data.compliant},${data.breaches}`);
      });
      
      // Convert to CSV string with UTF-8 BOM for Excel compatibility
      const csvContent = '\uFEFF' + csvRows.join('\n');
      
      // Generate filename
      const filename = `dashboard-report-${new Date().toISOString().split('T')[0]}.csv`;
      
      // Method 1: Try Blob URL approach first
      try {
        const blob = new Blob([csvContent], { 
          type: 'application/csv;charset=utf-8;' 
        });
        
        if (window.navigator && (window.navigator as any).msSaveOrOpenBlob) {
          // IE/Edge browser
          (window.navigator as any).msSaveOrOpenBlob(blob, filename);
          showToast.dismiss(loadingToastId);
          showToast.success('Report generated', 'Dashboard report downloaded successfully');
          return;
        }
        
        // Modern browsers
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        if (link.download !== undefined) {
          link.href = url;
          link.download = filename;
          link.style.display = 'none';
          link.setAttribute('download', filename);
          
          document.body.appendChild(link);
          
          // Trigger download immediately (must be synchronous for browser security)
          link.click();
          
          // Clean up after a short delay
          setTimeout(() => {
            if (document.body.contains(link)) {
              document.body.removeChild(link);
            }
            URL.revokeObjectURL(url);
          }, 100);
          
          showToast.dismiss(loadingToastId);
          showToast.success('Report generated', 'Dashboard report downloaded successfully');
          return;
        }
      } catch (blobError) {
        console.warn('Blob download failed, trying data URL:', blobError);
      }
      
      // Method 2: Fallback to data URL (for browsers that block blob URLs)
      try {
        // Use data URL with proper encoding
        const dataUrl = 'data:text/csv;charset=utf-8;base64,' + btoa(unescape(encodeURIComponent(csvContent)));
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        link.style.display = 'none';
        link.setAttribute('download', filename);
        
        document.body.appendChild(link);
        
        // Trigger immediately
        const clickEvent = new MouseEvent('click', {
          view: window,
          bubbles: true,
          cancelable: true,
        });
        link.dispatchEvent(clickEvent);
        
        setTimeout(() => {
          if (document.body.contains(link)) {
            document.body.removeChild(link);
          }
        }, 200);
        
        showToast.dismiss(loadingToastId);
        showToast.success('Report generated', 'Dashboard report downloaded successfully');
      } catch (dataUrlError) {
        // Method 3: Last resort - open in new window
        showToast.dismiss(loadingToastId);
        const newWindow = window.open();
        if (newWindow) {
          newWindow.document.write('<pre>' + csvContent.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>');
          showToast.info('Report opened', 'Please use your browser\'s save function (Ctrl+S / Cmd+S)');
        } else {
          showToast.error('Download blocked', 'Please allow pop-ups and try again');
        }
      }
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate report';
      showToast.error('Report generation failed', errorMessage);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout userRole="superadmin" userName="Sarah Admin">
        <LoadingCard />
      </DashboardLayout>
    );
  }

  if (error && !isAuthorized) {
    return (
      <DashboardLayout userRole="superadmin" userName="Sarah Admin">
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">Error Loading Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={() => window.location.reload()} className="mt-4">
              Retry
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  const handleViewOrganization = (organization: Organization) => {
    setSelectedOrganization(organization);
    setIsOrgModalOpen(true);
  };

  const handleViewProject = (projectId: string) => {
    showToast.info('Viewing project', `Project ID: ${projectId}`);
  };

  const handleViewIssue = (issueId: string) => {
    showToast.info('Viewing issue', `Issue ID: ${issueId}`);
  };

  return (
    <DashboardLayout userRole="superadmin" userName="Sarah Admin">
      <div className="space-y-8">
        <Breadcrumb />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Superadmin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Enterprise vulnerability management overview and administration</p>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => handleGenerateReport('pdf')} 
              className="gap-2"
              variant="default"
            >
              <FileText className="w-4 h-4" />
              Download PDF
            </Button>
            <Button 
              onClick={() => handleGenerateReport('csv')} 
              className="gap-2"
              variant="outline"
            >
              <Download className="w-4 h-4" />
              Download CSV
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-fit">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="organizations">Organizations</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent
            value="overview"
            className="space-y-6 data-[state=active]:animate-in data-[state=active]:fade-in"
          >
            <SuperadminOverviewTab
              metrics={dashboardData}
              trendData={trendData}
              severityData={severityData}
              recentActivity={recentActivity}
              organizationStats={organizationStats}
              statusDistributionData={statusDistributionData}
            />
          </TabsContent>

          <TabsContent
            value="organizations"
            className="space-y-6 data-[state=active]:animate-in data-[state=active]:fade-in"
          >
            <SuperadminOrganizationsTab organizations={organizations} onViewOrganization={handleViewOrganization} />
          </TabsContent>

          <TabsContent
            value="projects"
            className="space-y-6 data-[state=active]:animate-in data-[state=active]:fade-in"
          >
            <SuperadminProjectsTab projects={projectsForTab} onViewProject={handleViewProject} />
          </TabsContent>

          <TabsContent
            value="issues"
            className="space-y-6 data-[state=active]:animate-in data-[state=active]:fade-in"
          >
            <SuperadminIssuesTab issues={issuesForTab} onViewIssue={handleViewIssue} />
          </TabsContent>

          <TabsContent
            value="analytics"
            className="space-y-6 data-[state=active]:animate-in data-[state=active]:fade-in"
          >
            <SuperadminAnalyticsTab
              mttrData={mttrData}
              slaData={slaData}
              reopenData={reopenData}
              avgMttr="3.0 days"
              slaCompliance="94%"
              reopenRate="2.1%"
              activeIssues={47}
            />
          </TabsContent>
        </Tabs>
      </div>

      <OrganizationDetailsModal
        organization={selectedOrganization}
        open={isOrgModalOpen}
        onOpenChange={setIsOrgModalOpen}
      />
    </DashboardLayout>
  );
}
