'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { motion } from 'framer-motion';
import { Search, Plus, Download, Eye, Trash2, FileText, Clock, Edit, ChevronLeft, ChevronRight } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { showToast } from '@/lib/toast';

interface Report {
  id: string;
  projectName: string;
  type: 'WAPT' | 'MAPT' | 'WSPT' | 'NTPT' | 'SCR' | 'SCA';
  status: 'pending' | 'processing' | 'ready' | 'failed';
  generatedDate: string;
  issues: number;
  critical: number;
  fileSize: string;
  author: string;
}

const mockReports: Report[] = [
  { id: '1', projectName: 'Mobile Banking App', type: 'MAPT', status: 'ready', generatedDate: '2024-01-15', issues: 24, critical: 3, fileSize: '2.4 MB', author: 'Alice Tester' },
  { id: '2', projectName: 'Payment Gateway', type: 'WSPT', status: 'ready', generatedDate: '2024-01-14', issues: 18, critical: 2, fileSize: '1.8 MB', author: 'Bob Tester' },
  { id: '3', projectName: 'Admin Dashboard', type: 'WAPT', status: 'ready', generatedDate: '2024-01-13', issues: 32, critical: 1, fileSize: '3.2 MB', author: 'Alice Tester' },
  { id: '4', projectName: 'Network Infrastructure', type: 'NTPT', status: 'processing', generatedDate: '2024-01-16', issues: 0, critical: 0, fileSize: '-', author: 'Charlie Tester' },
  { id: '5', projectName: 'Smart Contract Audit', type: 'SCA', status: 'pending', generatedDate: '2024-01-16', issues: 0, critical: 0, fileSize: '-', author: 'Dave Tester' },
];

const statusColors = {
  pending: 'bg-muted text-muted-foreground',
  processing: 'bg-blue-500/20 text-blue-500',
  ready: 'bg-green-500/20 text-green-500',
  failed: 'bg-destructive/20 text-destructive',
};

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<Report | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const [editFormData, setEditFormData] = useState<Partial<Report>>({
    projectName: '',
    type: 'WAPT',
    author: '',
  });

  const filteredReports = reports.filter(report =>
    report.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedReports = filteredReports.slice(startIndex, endIndex);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleEdit = (report: Report) => {
    setSelectedReport(report);
    setEditFormData({
      projectName: report.projectName,
      type: report.type,
      author: report.author,
    });
    setIsEditOpen(true);
  };

  const handleUpdateReport = async () => {
    if (!selectedReport) return;
    
    let loadingToastId: string | number | undefined;
    try {
      loadingToastId = showToast.loading("Updating report...");
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      setReports(reports.map(r => 
        r.id === selectedReport.id 
          ? { ...r, ...editFormData }
          : r
      ));
      
      showToast.dismiss(loadingToastId);
      showToast.success("Report updated", "The report has been updated successfully");
      setIsEditOpen(false);
      setSelectedReport(null);
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to update report";
      showToast.error("Update failed", errorMessage);
    }
  };

  const handleDeleteClick = (report: Report) => {
    setReportToDelete(report);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!reportToDelete) return;
    
    let loadingToastId: string | number | undefined;
    try {
      loadingToastId = showToast.loading("Deleting report...");
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      setReports(reports.filter(r => r.id !== reportToDelete.id));
      
      showToast.dismiss(loadingToastId);
      showToast.success("Report deleted", `${reportToDelete.projectName} report has been deleted`);
      setIsDeleteOpen(false);
      setReportToDelete(null);
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to delete report";
      showToast.error("Delete failed", errorMessage);
    }
  };

  const handleDownload = async (report: Report) => {
    if (report.status !== 'ready') {
      showToast.error("Report not ready", "This report is not ready for download");
      return;
    }
    
    let loadingToastId: string | number | undefined;
    try {
      loadingToastId = showToast.loading("Preparing download...");
      
      // Simulate report generation/download
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Create a mock PDF content (in real app, this would be from API)
      const reportContent = `
PENETRATION TEST REPORT
${report.projectName} - ${report.type}

Generated: ${report.generatedDate}
Author: ${report.author}

SUMMARY:
- Total Issues: ${report.issues}
- Critical Issues: ${report.critical}
- Status: ${report.status}

This is a sample report content. In a real application, this would be a properly formatted PDF document.
      `.trim();
      
      // Create blob and download
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${report.projectName}_${report.type}_${report.generatedDate}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      showToast.dismiss(loadingToastId);
      showToast.success("Download started", "Report download has started");
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to download report";
      showToast.error("Download failed", errorMessage);
    }
  };

  return (
    <DashboardLayout userRole="admin" userName="Mike Admin">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Penetration Testing Reports</h1>
            <p className="text-muted-foreground mt-1">View and manage security assessment reports with evidence and remediation guidance</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Generate Report
          </Button>
        </div>

        {/* Search */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search reports by project name or testing type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Reports Table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border/50">
            <CardContent className="pt-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Project</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Issues Found</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Author</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Generated</th>
                      <th className="text-right py-3 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedReports.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-8 text-muted-foreground">
                          No reports found
                        </td>
                      </tr>
                    ) : (
                      paginatedReports.map((report, index) => (
                        <motion.tr
                          key={report.id}
                          className="border-b border-border/50 hover:bg-card/50 transition-colors"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium text-foreground">{report.projectName}</p>
                                <p className="text-xs text-muted-foreground">{report.fileSize}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <Badge variant="outline">{report.type}</Badge>
                          </td>
                          <td className="py-4 px-4">
                            <Badge className={statusColors[report.status]}>
                              {report.status === 'processing' && <Clock className="w-3 h-3 mr-1 inline animate-spin" />}
                              {report.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="text-foreground font-medium">{report.issues}</span>
                              {report.critical > 0 && (
                                <Badge className="bg-destructive/20 text-destructive text-xs">
                                  {report.critical} critical
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">{report.author}</td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">{report.generatedDate}</td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex justify-end gap-2">
                              {report.status === 'ready' && (
                                <>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => setSelectedReport(report)}
                                    title="View report"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => handleDownload(report)}
                                    title="Download PDF"
                                  >
                                    <Download className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleEdit(report)}
                                title="Edit report"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-destructive hover:text-destructive" 
                                onClick={() => handleDeleteClick(report)}
                                title="Delete report"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pagination Controls */}
        {filteredReports.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Label className="text-sm text-muted-foreground">Items per page:</Label>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-[80px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredReports.length)} of {filteredReports.length} reports
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="w-10"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Report Dialog */}
      {selectedReport && (
        <Dialog open={isEditOpen} onOpenChange={(open) => {
          setIsEditOpen(open);
          if (!open) setSelectedReport(null);
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Report</DialogTitle>
              <DialogDescription>Update report details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-project-name">Project Name</Label>
                <Input
                  id="edit-project-name"
                  value={editFormData.projectName}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, projectName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-type">Testing Type</Label>
                <Select
                  value={editFormData.type}
                  onValueChange={(value) => setEditFormData((prev) => ({ ...prev, type: value as Report['type'] }))}
                >
                  <SelectTrigger id="edit-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WAPT">WAPT - Web App Penetration Testing</SelectItem>
                    <SelectItem value="MAPT">MAPT - Mobile App Penetration Testing</SelectItem>
                    <SelectItem value="WSPT">WSPT - Web Services/API Testing</SelectItem>
                    <SelectItem value="NTPT">NTPT - Network Penetration Testing</SelectItem>
                    <SelectItem value="SCR">SCR - Source Code Review</SelectItem>
                    <SelectItem value="SCA">SCA - Smart Contract Audit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-author">Author</Label>
                <Input
                  id="edit-author"
                  value={editFormData.author}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, author: e.target.value }))}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsEditOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleUpdateReport}>
                  Update Report
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the report for{" "}
              <span className="font-semibold">{reportToDelete?.projectName}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setReportToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Report Preview Dialog */}
      {selectedReport && (
        <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedReport.projectName} - {selectedReport.type} Report</DialogTitle>
              <DialogDescription>Generated {selectedReport.generatedDate} by {selectedReport.author}</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-2">Total Issues</p>
                  <p className="text-3xl font-bold text-foreground">{selectedReport.issues}</p>
                </div>
                <div className="p-4 rounded-lg bg-destructive/10 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-2">Critical</p>
                  <p className="text-3xl font-bold text-destructive">{selectedReport.critical}</p>
                </div>
                <div className="p-4 rounded-lg bg-accent/10 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-2">Status</p>
                  <Badge className={statusColors[selectedReport.status]}>
                    {selectedReport.status}
                  </Badge>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold text-foreground mb-3">Executive Summary</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  This penetration test identified <strong>{selectedReport.issues} security findings</strong> across the <strong>{selectedReport.projectName}</strong> application. 
                  Of these, <strong>{selectedReport.critical} were classified as critical severity</strong> and require immediate remediation to prevent potential exploitation.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The report contains detailed technical analysis, step-by-step proof-of-concept demonstrations, and actionable remediation recommendations for each vulnerability. 
                  Evidence of fixes and retest results are included to verify complete remediation.
                </p>
              </div>

              {/* Report Contents */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold text-foreground mb-3">Report Contents</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Vulnerability Classification & CVSS Scoring</li>
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Technical Descriptions & Attack Vectors</li>
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Proof of Concept & Exploitation Steps</li>
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Remediation & Mitigation Strategies</li>
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Retest Evidence & Verification Results</li>
                  <li className="flex items-center gap-2"><span className="text-accent">✓</span> Compliance References (OWASP, CWE, PCI-DSS)</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="border-t border-border pt-6 flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {
                    setSelectedReport(null);
                    handleEdit(selectedReport!);
                  }}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Report
                </Button>
                <Button 
                  className="flex-1 gap-2"
                  onClick={() => handleDownload(selectedReport!)}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}
