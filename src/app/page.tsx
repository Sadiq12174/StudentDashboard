'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StudentDashboard } from '@/components/StudentDashboard';
import { AdminDashboard } from '@/components/AdminDashboard';
import { mockAssignments, mockStudents, mockSubmissions, Assignment } from '@/data/mockData';
import { BarChart3 } from 'lucide-react';

export default function Home() {
  const [currentRole, setCurrentRole] = useState<'student' | 'admin'>('student');
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [studentProgress, setStudentProgress] = useState(0);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    const savedAssignments = localStorage.getItem('assignments');
    const savedSubmissions = localStorage.getItem('submissions');

    if (savedRole) {
      setCurrentRole(savedRole as 'student' | 'admin');
    }
    
    if (savedAssignments) {
      setAssignments(JSON.parse(savedAssignments));
    }
    
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions));
    }
  }, []);

  // Calculate student progress
  useEffect(() => {
    if (currentRole === 'student') {
      // For demo purposes, assume we're student with ID '1'
      const studentSubmissions = submissions.filter(s => s.studentId === '1');
      const submittedCount = studentSubmissions.filter(s => s.status === 'submitted').length;
      const progress = assignments.length > 0 ? Math.round((submittedCount / assignments.length) * 100) : 0;
      setStudentProgress(progress);
    }
  }, [currentRole, assignments, submissions]);

  // Save data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('userRole', currentRole);
    localStorage.setItem('assignments', JSON.stringify(assignments));
    localStorage.setItem('submissions', JSON.stringify(submissions));
  }, [currentRole, assignments, submissions]);

  const handleMarkSubmitted = (assignmentId: string, files?: File[]) => {
    const newSubmissions = submissions.map(submission => 
      submission.assignmentId === assignmentId && submission.studentId === '1'
        ? { ...submission, status: 'submitted' as const, submittedAt: new Date().toISOString() }
        : submission
    );
    setSubmissions(newSubmissions);
    
    // In a real app, you would upload files to a server here
    if (files && files.length > 0) {
      console.log('Files to upload:', files);
      // Simulate file upload
      setTimeout(() => {
        console.log('Files uploaded successfully');
      }, 1000);
    }
  };

  const handleCreateAssignment = (assignmentData: Omit<Assignment, 'id' | 'status' | 'createdAt'>) => {
    const newAssignment: Assignment = {
      ...assignmentData,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setAssignments(prev => [...prev, newAssignment]);
  };

  const renderDashboard = () => {
    if (currentRole === 'student') {
      return (
        <StudentDashboard
          assignments={assignments}
          submissions={submissions}
          onMarkSubmitted={handleMarkSubmitted}
        />
      );
    } else {
      return (
        <AdminDashboard
          assignments={assignments}
          students={mockStudents}
          submissions={submissions}
          onCreateAssignment={handleCreateAssignment}
        />
      );
    }
  };

  return (
    <DashboardLayout
      currentRole={currentRole}
      onRoleChange={setCurrentRole}
      studentProgress={studentProgress}
    >
      {renderDashboard()}
    </DashboardLayout>
  );
}