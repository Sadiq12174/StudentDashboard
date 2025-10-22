'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, BookOpen, Settings, BarChart3, Sparkles } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentRole: 'student' | 'admin';
  onRoleChange: (role: 'student' | 'admin') => void;
  studentProgress?: number;
}

export function DashboardLayout({ children, currentRole, onRoleChange, studentProgress = 0 }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-chart-2/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="flex flex-col md:flex-row min-h-screen relative z-10">
        {/* Sidebar */}
        <div className="w-full md:w-72 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-l border-slate-200/50 dark:border-slate-700/50 modern-shadow-lg">
          <div className="p-6">
            {/* Logo and Title */}
            <div className="flex items-center gap-3 mb-8">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-chart-2 rounded-xl flex items-center justify-center modern-shadow">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                  Assignment Hub
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Student Dashboard
                </p>
              </div>
            </div>

            {/* Role Switcher */}
            <Card className="mb-6 modern-card border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Current Role
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    variant={currentRole === 'student' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onRoleChange('student')}
                    className="modern-button flex-1 bg-primary/10 hover:bg-primary/20 border-primary/20 text-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Student
                  </Button>
                  <Button
                    variant={currentRole === 'admin' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onRoleChange('admin')}
                    className="modern-button flex-1 bg-primary/10 hover:bg-primary/20 border-primary/20 text-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Student Progress (only shown for student role) */}
            {currentRole === 'student' && (
              <Card className="modern-card border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Completed</span>
                      <span className="font-bold text-primary">{studentProgress}%</span>
                    </div>
                    <div className="relative">
                      <Progress value={studentProgress} className="h-3 modern-progress" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                        {studentProgress}%
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Complete</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card className="modern-card border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-xs text-slate-600 dark:text-slate-400">Active</span>
                    </div>
                    <Badge className="modern-badge-primary text-xs">3</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-slate-600 dark:text-slate-400">Completed</span>
                    </div>
                    <Badge className="modern-badge-success text-xs">1</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs text-slate-600 dark:text-slate-400">Pending</span>
                    </div>
                    <Badge className="modern-badge-warning text-xs">2</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                    {currentRole === 'student' ? 'Student Dashboard' : 'Admin Dashboard'}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">
                    {currentRole === 'student' 
                      ? 'Manage your assignments and track your progress'
                      : 'Create assignments and monitor student submissions'
                    }
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="modern-badge-primary">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {currentRole === 'student' ? 'Student View' : 'Admin View'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Content */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}