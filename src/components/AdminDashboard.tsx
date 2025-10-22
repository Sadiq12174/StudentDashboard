'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Calendar, Users, CheckCircle, AlertCircle, Clock, ExternalLink, BookOpen, BarChart3, Sparkles, Target, TrendingUp } from 'lucide-react';
import { Assignment, Student, Submission } from '@/data/mockData';

interface AdminDashboardProps {
  assignments: Assignment[];
  students: Student[];
  submissions: Submission[];
  onCreateAssignment: (assignment: Omit<Assignment, 'id' | 'status' | 'createdAt'>) => void;
}

export function AdminDashboard({ assignments, students, submissions, onCreateAssignment }: AdminDashboardProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    dueDate: '',
    googleDriveLink: ''
  });

  const handleCreateAssignment = () => {
    if (newAssignment.title && newAssignment.description && newAssignment.dueDate) {
      onCreateAssignment(newAssignment);
      setNewAssignment({ title: '', description: '', dueDate: '', googleDriveLink: '' });
      setIsCreateDialogOpen(false);
    }
  };

  const getSubmissionStats = () => {
    const totalSubmissions = submissions.length;
    const completedSubmissions = submissions.filter(s => s.status === 'submitted').length;
    return {
      total: totalSubmissions,
      completed: completedSubmissions,
      pending: totalSubmissions - completedSubmissions
    };
  };

  const getAssignmentStats = () => {
    return assignments.map(assignment => {
      const assignmentSubmissions = submissions.filter(s => s.assignmentId === assignment.id);
      const submittedCount = assignmentSubmissions.filter(s => s.status === 'submitted').length;
      const totalCount = assignmentSubmissions.length;
      
      return {
        ...assignment,
        submittedCount,
        totalCount,
        submissionRate: totalCount > 0 ? Math.round((submittedCount / totalCount) * 100) : 0
      };
    });
  };

  const getStudentProgress = () => {
    return students.map(student => {
      const studentSubmissions = submissions.filter(s => s.studentId === student.id);
      const submittedCount = studentSubmissions.filter(s => s.status === 'submitted').length;
      const totalCount = assignments.length;
      
      return {
        ...student,
        submittedCount,
        totalCount,
        progress: totalCount > 0 ? Math.round((submittedCount / totalCount) * 100) : 0
      };
    });
  };

  const stats = getSubmissionStats();
  const assignmentStats = getAssignmentStats();
  const studentProgress = getStudentProgress();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="modern-card border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              {assignments.length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active assignments
            </p>
          </CardContent>
        </Card>
        
        <Card className="modern-card border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Submissions</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              {stats.completed}/{stats.total}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Completed assignments
            </p>
          </CardContent>
        </Card>
        
        <Card className="modern-card border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <BarChart3 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </div>
            <div className="relative mt-2">
              <Progress value={stats.total > 0 ? (stats.completed / stats.total) * 100 : 0} className="h-2 modern-progress" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="modern-card border-0 shadow-lg bg-gradient-to-r from-primary/5 to-chart-2/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Students</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              {students.filter(s => s.role === 'student').length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active students
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Create Assignment Button */}
      <div className="flex justify-end">
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="modern-button bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0 shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Create New Assignment
            </Button>
          </DialogTrigger>
          <DialogContent className="modern-card border-0 shadow-xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-slate-900 dark:text-slate-100">Create New Assignment</DialogTitle>
              <DialogDescription className="text-slate-600 dark:text-slate-400">
                Add a new assignment for students to complete.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label htmlFor="title" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Assignment Title
                </label>
                <Input
                  id="title"
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter assignment title"
                  className="modern-card border-0 shadow-sm"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="description" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Description
                </label>
                <Textarea
                  id="description"
                  value={newAssignment.description}
                  onChange={(e) => setNewAssignment(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter assignment description"
                  rows={3}
                  className="modern-card border-0 shadow-sm"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="dueDate" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Due Date
                </label>
                <Input
                  id="dueDate"
                  type="date"
                  value={newAssignment.dueDate}
                  onChange={(e) => setNewAssignment(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="modern-card border-0 shadow-sm"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="googleDriveLink" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Google Drive Link (Optional)
                </label>
                <Input
                  id="googleDriveLink"
                  value={newAssignment.googleDriveLink}
                  onChange={(e) => setNewAssignment(prev => ({ ...prev, googleDriveLink: e.target.value }))}
                  placeholder="https://drive.google.com/..."
                  className="modern-card border-0 shadow-sm"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="modern-button">
                Cancel
              </Button>
              <Button onClick={handleCreateAssignment} disabled={!newAssignment.title || !newAssignment.description || !newAssignment.dueDate} className="modern-button bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0">
                Create Assignment
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Assignment Overview */}
      <Card className="modern-card border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">Assignments Overview</span>
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            View all assignments and their submission statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignmentStats.map((assignment) => (
              <div key={assignment.id} className="modern-card border-0 shadow-sm p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">{assignment.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {assignment.description}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Due: {formatDate(assignment.dueDate)}
                      </span>
                      {assignment.googleDriveLink && (
                        <a 
                          href={assignment.googleDriveLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-primary hover:underline transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Materials
                        </a>
                      )}
                    </div>
                  </div>
                  <Badge className={assignment.submissionRate >= 50 ? 'modern-badge-success' : assignment.submissionRate >= 25 ? 'modern-badge-warning' : 'modern-badge-primary'}>
                    {assignment.submissionRate}% Complete
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">
                      Submissions: {assignment.submittedCount}/{assignment.totalCount}
                    </span>
                    <span className="font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                      {assignment.submissionRate}%
                    </span>
                  </div>
                  <div className="relative">
                    <Progress value={assignment.submissionRate} className="h-2 modern-progress" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Student Progress */}
      <Card className="modern-card border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">Student Progress</span>
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Track individual student assignment completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {studentProgress.map((student) => (
              <div key={student.id} className="modern-card border-0 shadow-sm p-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {student.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={student.progress === 100 ? 'modern-badge-success' : student.progress >= 50 ? 'modern-badge-warning' : 'modern-badge-primary'}>
                      {student.progress}% Complete
                    </Badge>
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-chart-2 rounded-full flex items-center justify-center modern-shadow">
                      <span className="text-white text-sm font-bold">
                        {student.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">
                      Completed: {student.submittedCount}/{student.totalCount}
                    </span>
                    <span className="font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                      {student.progress}%
                    </span>
                  </div>
                  <div className="relative">
                    <Progress value={student.progress} className="h-2 modern-progress" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}