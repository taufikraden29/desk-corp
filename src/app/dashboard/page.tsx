'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Circle, 
  Play,
  Eye,
  Plus,
  TrendingUp,
  DollarSign,
  User,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import the database types
import { 
  Company, 
  Division, 
  Project, 
  Task,
  EmployeePerformance,
  TimeEntry,
  TaskComment,
  ProjectResponsibility,
  DelegationHistory,
  CompanyUser,
  ProjectMember
} from '@/types/database';

// Mock data service functions (these would connect to your actual service layer)
const mockData = {
  companies: [
    {
      id: '1',
      name: 'PT. Contoh Maju',
      description: 'Perusahaan teknologi inovatif',
      address: 'Jl. Teknologi No. 123',
      phone: '+62 21 12345678',
      email: 'info@contohmaju.com',
      settings: { taskPrefix: 'TSK', timeTracking: true },
      created_at: '2023-01-15T00:00:00Z',
      updated_at: '2023-01-15T00:00:00Z'
    }
  ] as Company[],
  
  divisions: [
    {
      id: '1',
      company_id: '1',
      name: 'IT Department',
      description: 'Divisi Teknologi Informasi',
      manager_id: 'user-1',
      color: '#3498db',
      budget: 100000,
      created_at: '2023-01-15T00:00:00Z',
      updated_at: '2023-01-15T00:00:00Z'
    }
  ] as Division[],
  
  projects: [
    {
      id: '1',
      division_id: '1',
      name: 'Website Redesign',
      description: 'Redesign company website for better UX',
      type: 'project',
      status: 'active',
      priority: 'high',
      start_date: '2023-02-01T00:00:00Z',
      end_date: '2023-05-01T00:00:00Z',
      budget: 50000,
      actual_cost: 35000,
      progress: 65,
      owner_id: 'user-1',
      pic_id: 'user-2',
      coordinator_id: 'user-3',
      created_at: '2023-01-20T00:00:00Z',
      updated_at: '2023-02-20T00:00:00Z'
    },
    {
      id: '2',
      division_id: '1',
      name: 'Mobile App Development',
      description: 'Develop new mobile application',
      type: 'project',
      status: 'active',
      priority: 'high',
      start_date: '2023-03-01T00:00:00Z',
      end_date: '2023-08-01T00:00:00Z',
      budget: 120000,
      actual_cost: 45000,
      progress: 35,
      owner_id: 'user-1',
      pic_id: 'user-3',
      coordinator_id: 'user-4',
      created_at: '2023-02-15T00:00:00Z',
      updated_at: '2023-03-20T00:00:00Z'
    }
  ] as Project[],
  
  tasks: [
    {
      id: '1',
      project_id: '1',
      title: 'Create wireframes for new design',
      description: 'Design wireframes for the homepage and key sections',
      status: 'done',
      priority: 'high',
      due_date: '2023-02-15T00:00:00Z',
      assignee_id: 'user-2',
      creator_id: 'user-1',
      delegated_by: undefined,
      delegated_at: undefined,
      is_delegated: false,
      original_assignee_id: undefined,
      delegation_notes: undefined,
      delegation_chain: [],
      estimated_hours: 10,
      actual_hours: 8,
      position: 0,
      labels: ['design', 'frontend'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      completed_at: '2023-02-14T15:30:00Z',
      created_at: '2023-02-01T00:00:00Z',
      updated_at: '2023-02-14T15:30:00Z'
    },
    {
      id: '2',
      project_id: '1',
      title: 'Implement responsive layout',
      description: 'Create responsive CSS for all screen sizes',
      status: 'in_progress',
      priority: 'medium',
      due_date: '2023-03-01T00:00:00Z',
      assignee_id: 'user-3',
      creator_id: 'user-1',
      delegated_by: undefined,
      delegated_at: undefined,
      is_delegated: false,
      original_assignee_id: undefined,
      delegation_notes: undefined,
      delegation_chain: [],
      estimated_hours: 15,
      actual_hours: 6,
      position: 1,
      labels: ['frontend', 'css'],
      attachments: [],
      depends_on: ['1'],
      is_blocked: false,
      completed_at: undefined,
      created_at: '2023-02-02T00:00:00Z',
      updated_at: '2023-02-15T00:00:00Z'
    },
    {
      id: '3',
      project_id: '2',
      title: 'API Integration',
      description: 'Integrate with backend services',
      status: 'todo',
      priority: 'high',
      due_date: '2023-04-01T00:00:00Z',
      assignee_id: 'user-4',
      creator_id: 'user-1',
      delegated_by: undefined,
      delegated_at: undefined,
      is_delegated: false,
      original_assignee_id: undefined,
      delegation_notes: undefined,
      delegation_chain: [],
      estimated_hours: 20,
      actual_hours: 0,
      position: 0,
      labels: ['backend', 'api'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      completed_at: undefined,
      created_at: '2023-03-05T00:00:00Z',
      updated_at: '2023-03-05T00:00:00Z'
    }
  ] as Task[]
};

const DashboardPage = () => {
  const [companies] = useState<Company[]>(mockData.companies);
  const [divisions] = useState<Division[]>(mockData.divisions);
  const [projects] = useState<Project[]>(mockData.projects);
  const [tasks] = useState<Task[]>(mockData.tasks);
  
  // Calculate statistics
  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const inProgressTasks = tasks.filter(task => task.status === 'in_progress').length;
  const activeProjects = projects.filter(project => project.status === 'active' || project.status === 'planning').length;
  const totalBudget = projects.reduce((sum, project) => sum + (project.budget || 0), 0);
  const spentBudget = projects.reduce((sum, project) => sum + (project.actual_cost || 0), 0);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'todo': return <Circle className="h-4 w-4 text-gray-500" />;
      case 'in_progress': return <Play className="h-4 w-4 text-blue-500" />;
      case 'review': return <Eye className="h-4 w-4 text-yellow-500" />;
      case 'done': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      default: return <Circle className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Task
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
              <BarChart3 className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
              <p className="text-xs text-gray-500">+2 from last month</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Active Projects</CardTitle>
              <Building2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProjects}</div>
              <p className="text-xs text-gray-500">In progress</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Tasks Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedTasks}</div>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500">{Math.round((completedTasks/tasks.length)*100)}% of total</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Budget Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${spentBudget.toLocaleString()}</div>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500">of ${totalBudget.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Projects */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Projects Overview</CardTitle>
                  <Button variant="ghost" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projects.map(project => (
                    <div key={project.id} className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{project.name}</h3>
                        <Badge 
                          variant={project.status === 'active' ? 'default' : 
                                  project.status === 'completed' ? 'secondary' : 'outline'}
                          className={project.status === 'active' ? 'bg-blue-500' : 
                                   project.status === 'completed' ? 'bg-green-500' : 
                                   project.status === 'planning' ? 'bg-yellow-500' : 'bg-gray-500'}
                        >
                          {project.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-500">Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2 mb-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Budget: ${project.actual_cost?.toLocaleString()} / ${project.budget?.toLocaleString()}</span>
                        <span>Due: {project.end_date ? new Date(project.end_date).toLocaleDateString() : 'No due date'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Tasks */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Recent Tasks</CardTitle>
                  <Button variant="ghost" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.slice(0, 5).map(task => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(task.status)}
                        <div>
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <p className="text-sm text-gray-500">{task.project_id}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={task.priority === 'low' ? 'secondary' : 
                                  task.priority === 'medium' ? 'default' : 
                                  task.priority === 'high' ? 'destructive' : 'outline'}
                        >
                          {task.priority}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Activity & Stats */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks
                    .filter(task => task.due_date && new Date(task.due_date) > new Date() && task.status !== 'done')
                    .sort((a, b) => new Date(a.due_date || '').getTime() - new Date(b.due_date || '').getTime())
                    .slice(0, 3)
                    .map(task => (
                      <div key={task.id} className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <p className="text-sm text-gray-500">{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}</p>
                        </div>
                        <Badge variant="outline" className="capitalize">{task.status.replace('_', ' ')}</Badge>
                      </div>
                    ))}
                  {tasks.filter(task => task.due_date && new Date(task.due_date) > new Date() && task.status !== 'done').length === 0 && (
                    <p className="text-gray-500 text-center py-4">No upcoming deadlines</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Task Distribution */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Task Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Circle className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm">To Do</span>
                    </div>
                    <span className="text-sm font-medium">{tasks.filter(t => t.status === 'todo').length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Play className="h-4 w-4 text-blue-500 mr-2" />
                      <span className="text-sm">In Progress</span>
                    </div>
                    <span className="text-sm font-medium">{inProgressTasks}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-sm">Completed</span>
                    </div>
                    <span className="text-sm font-medium">{completedTasks}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="flex flex-col items-center p-4">
                    <Plus className="h-5 w-5 mb-1" />
                    <span className="text-xs">New Task</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-4">
                    <Calendar className="h-5 w-5 mb-1" />
                    <span className="text-xs">Schedule</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-4">
                    <User className="h-5 w-5 mb-1" />
                    <span className="text-xs">Assign</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-4">
                    <TrendingUp className="h-5 w-5 mb-1" />
                    <span className="text-xs">Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;