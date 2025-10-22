'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Clock, CheckCircle, AlertCircle, Calendar, BarChart3, Sparkles, Target, Upload, FileText } from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';
import { Assignment, Submission } from '@/data/mockData';

interface StudentDashboardProps {
  assignments: Assignment[];
  submissions: Submission[];
  onMarkSubmitted: (assignmentId: string, files?: File[]) => void;
}

export function StudentDashboard({ assignments, submissions, onMarkSubmitted }: StudentDashboardProps) {
  const [submittedAssignments, setSubmittedAssignments] = useState<Set<string>>(new Set());
  const [confirmDialog, setConfirmDialog] = useState<{ open: boolean; assignmentId: string; files?: File[] }>({ open: false, assignmentId: '', files: [] });
  const [finalConfirmDialog, setFinalConfirmDialog] = useState<{ open: boolean; assignmentId: string; files?: File[] }>({ open: false, assignmentId: '', files: [] });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  useEffect(() => {
    // Load submitted assignments from localStorage
    const saved = localStorage.getItem('submittedAssignments');
    if (saved) {
      setSubmittedAssignments(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    // Save submitted assignments to localStorage
    localStorage.setItem('submittedAssignments', JSON.stringify(Array.from(submittedAssignments)));
  }, [submittedAssignments]);

  const getAssignmentStatus = (assignmentId: string) => {
    return submittedAssignments.has(assignmentId) ? 'submitted' : 'pending';
  };

  const getSubmissionCount = () => {
    return submittedAssignments.size;
  };

  const getTotalAssignments = () => {
    return assignments.length;
  };

  const getProgressPercentage = () => {
    if (getTotalAssignments() === 0) return 0;
    return Math.round((getSubmissionCount() / getTotalAssignments()) * 100);
  };

  const handleMarkSubmitted = (assignmentId: string) => {
    setConfirmDialog({ open: true, assignmentId, files: selectedFiles });
  };

  const handleConfirmSubmission = () => {
    setConfirmDialog({ open: false, assignmentId: '', files: [] });
    setFinalConfirmDialog({ open: true, assignmentId: confirmDialog.assignmentId, files: confirmDialog.files });
  };

  const handleFinalSubmit = () => {
    const assignmentId = finalConfirmDialog.assignmentId;
    const files = finalConfirmDialog.files;
    setSubmittedAssignments(prev => new Set([...prev, assignmentId]));
    onMarkSubmitted(assignmentId, files);
    setSelectedFiles([]);
    setFinalConfirmDialog({ open: false, assignmentId: '', files: [] });
  };

  const handleFileSelect = (files: File[]) => {
    setSelectedFiles(files);
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="modern-card border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">Your Progress</span>
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Track your assignment completion progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Completed Assignments
              </span>
              <span className="text-sm font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                {getSubmissionCount()} / {getTotalAssignments()}
              </span>
            </div>
            <div className="relative">
              <Progress value={getProgressPercentage()} className="h-3 modern-progress" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
            <div className="text-center">
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                {getProgressPercentage()}%
              </span>
              <p className="text-sm text-slate-500 dark:text-slate-400">Complete</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motivational Banner */}
      <Card className="modern-card border-0 shadow-lg bg-gradient-to-r from-primary/5 to-chart-2/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-chart-2 rounded-full flex items-center justify-center modern-shadow">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Keep Going! 💪</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                You're doing great! Complete {getTotalAssignments() - getSubmissionCount()} more assignments to reach 100%.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assignments List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Your Assignments
          </h3>
          <Badge className="modern-badge-primary">
            <Sparkles className="w-3 h-3 mr-1" />
            {assignments.length} Total
          </Badge>
        </div>
        
        {assignments.length === 0 ? (
          <Card className="modern-card border-0 shadow-lg">
            <CardContent className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500 dark:text-slate-400">
                No assignments available at the moment.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {assignments.map((assignment) => {
              const status = getAssignmentStatus(assignment.id);
              const overdue = isOverdue(assignment.dueDate) && status === 'pending';
              
              return (
                <Card key={assignment.id} className={`modern-card border-0 shadow-lg ${overdue ? 'ring-2 ring-red-500/20' : ''}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2 font-semibold text-slate-900 dark:text-slate-100">
                          {assignment.title}
                        </CardTitle>
                        <CardDescription className="text-sm line-clamp-3 text-slate-600 dark:text-slate-400 mt-1">
                          {assignment.description}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        {status === 'submitted' ? (
                          <div className="relative">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></div>
                          </div>
                        ) : overdue ? (
                          <div className="relative">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></div>
                          </div>
                        ) : (
                          <Clock className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span className={overdue ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-400'}>
                            Due: {formatDate(assignment.dueDate)}
                          </span>
                        </div>
                        <Badge 
                          className={status === 'submitted' ? 'modern-badge-success' : overdue ? 'modern-badge-danger' : 'modern-badge-primary'}
                        >
                          {status === 'submitted' ? 'Submitted' : overdue ? 'Overdue' : 'Pending'}
                        </Badge>
                      </div>
                      
                      {status === 'pending' && (
                        <div className="space-y-4">
                          {/* File Upload Section */}
                          <FileUpload 
                            onFileSelect={handleFileSelect}
                            maxFiles={5}
                            maxSize={10}
                            acceptedTypes={['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png', '.gif', '.zip', '.rar']}
                          />
                          
                          {/* Submit Button */}
                          <AlertDialog open={confirmDialog.open && confirmDialog.assignmentId === assignment.id} onOpenChange={(open) => setConfirmDialog({ open, assignmentId: assignment.id, files: selectedFiles })}>
                            <AlertDialogTrigger asChild>
                              <Button 
                                className="modern-button w-full bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0 shadow-md"
                                disabled={selectedFiles.length === 0}
                              >
                                <Upload className="w-4 h-4 mr-2" />
                                Submit Assignment
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="modern-card border-0 shadow-xl max-w-md">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-slate-900 dark:text-slate-100">Confirm Submission</AlertDialogTitle>
                                <AlertDialogDescription className="text-slate-600 dark:text-slate-400">
                                  Are you sure you want to submit "{assignment.title}" with {selectedFiles.length} file(s)? 
                                  This action cannot be undone.
                                </AlertDialogDescription>
                                {selectedFiles.length > 0 && (
                                  <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                      Selected Files:
                                    </p>
                                    <div className="space-y-1">
                                      {selectedFiles.map((file, index) => (
                                        <div key={index} className="flex items-center gap-2 text-sm">
                                          <FileText className="w-4 h-4 text-slate-500" />
                                          <span className="text-slate-600 dark:text-slate-400 truncate">
                                            {file.name}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="modern-button">Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleConfirmSubmission} className="modern-button bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0">
                                  Yes, submit assignment
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      )}
                      
                      {status === 'submitted' && (
                        <div className="text-center space-y-2">
                          <Button variant="outline" className="modern-button w-full bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-600 dark:text-green-400" disabled>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Submitted
                          </Button>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Files were uploaded successfully
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Final Confirmation Dialog */}
      <AlertDialog open={finalConfirmDialog.open} onOpenChange={(open) => setFinalConfirmDialog({ open, assignmentId: '', files: [] })}>
        <AlertDialogContent className="modern-card border-0 shadow-xl max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-slate-900 dark:text-slate-100">Final Confirmation</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-600 dark:text-slate-400">
              Please confirm that you have truly submitted "{assignments.find(a => a.id === finalConfirmDialog.assignmentId)?.title}" 
              with {finalConfirmDialog.files?.length || 0} file(s).
              This action will mark the assignment as completed and cannot be reversed.
            </AlertDialogDescription>
            {finalConfirmDialog.files && finalConfirmDialog.files.length > 0 && (
              <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-2">
                  ✅ Files Ready for Submission:
                </p>
                <div className="space-y-1">
                  {finalConfirmDialog.files.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-green-700 dark:text-green-300">
                        {file.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="modern-button">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleFinalSubmit} className="modern-button bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0">
              Confirm Submission
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}