'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Task } from '@/types/database';
import { TaskStatus, TaskPriority } from '@/types/database';

// Mock service for tasks
const mockTasks = [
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
  }
] as Task[];

const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [newTask, setNewTask] = useState<Omit<Task, 'id' | 'created_at' | 'updated_at' | 'actual_hours' | 'position' | 'delegation_chain' | 'delegated_at' | 'completed_at' | 'is_delegated'>>({
    project_id: '1',
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    due_date: '',
    assignee_id: '',
    creator_id: 'user-1',
    delegated_by: undefined,
    original_assignee_id: undefined,
    delegation_notes: undefined,
    estimated_hours: 0,
    labels: [],
    attachments: [],
    depends_on: [],
    is_blocked: false,
  });

  const handleAddTask = () => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}`,
      actual_hours: 0,
      position: tasks.length,
      delegation_chain: [],
      delegated_at: undefined,
      completed_at: undefined,
      is_delegated: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setTasks([...tasks, task]);
    setNewTask({
      project_id: '1',
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      due_date: '',
      assignee_id: '',
      creator_id: 'user-1',
      delegated_by: undefined,
      original_assignee_id: undefined,
      delegation_notes: undefined,
      estimated_hours: 0,
      labels: [],
      attachments: [],
      depends_on: [],
      is_blocked: false,
    });
  };

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const labels = e.target.value.split(',').map(label => label.trim()).filter(label => label);
    setNewTask({...newTask, labels});
  };

  const handleDependencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dependencies = e.target.value.split(',').map(dep => dep.trim()).filter(dep => dep);
    setNewTask({...newTask, depends_on: dependencies});
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Task</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="title">Title</Label>
                <Input 
                  id="title" 
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description" 
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="project">Project ID</Label>
                <Input 
                  id="project" 
                  value={newTask.project_id}
                  onChange={(e) => setNewTask({...newTask, project_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={newTask.status}
                  onChange={(e) => setNewTask({...newTask, status: e.target.value as TaskStatus})}
                  className="w-full p-2 border rounded"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <select
                  id="priority"
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value as TaskPriority})}
                  className="w-full p-2 border rounded"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div>
                <Label htmlFor="assignee">Assignee ID</Label>
                <Input 
                  id="assignee" 
                  value={newTask.assignee_id}
                  onChange={(e) => setNewTask({...newTask, assignee_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="due_date">Due Date</Label>
                <Input 
                  id="due_date" 
                  type="date"
                  value={newTask.due_date}
                  onChange={(e) => setNewTask({...newTask, due_date: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="estimated_hours">Estimated Hours</Label>
                <Input 
                  id="estimated_hours" 
                  type="number"
                  value={newTask.estimated_hours}
                  onChange={(e) => setNewTask({...newTask, estimated_hours: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="labels">Labels (comma-separated)</Label>
                <Input 
                  id="labels" 
                  value={newTask.labels.join(', ')}
                  onChange={handleLabelChange}
                />
              </div>
              <div>
                <Label htmlFor="dependencies">Dependencies (comma-separated IDs)</Label>
                <Input 
                  id="dependencies" 
                  value={newTask.depends_on.join(', ')}
                  onChange={handleDependencyChange}
                />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <input
                  type="checkbox"
                  id="is_blocked"
                  checked={newTask.is_blocked}
                  onChange={(e) => setNewTask({...newTask, is_blocked: e.target.checked})}
                />
                <Label htmlFor="is_blocked">Is Blocked</Label>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTask}>Add Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(task => (
          <Card key={task.id}>
            <CardHeader>
              <div className="flex justify-between">
                <CardTitle className="text-lg">{task.title}</CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  task.status === 'todo' ? 'bg-gray-100 text-gray-800' :
                  task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                  task.status === 'review' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {task.status.replace('_', ' ')}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  task.priority === 'low' ? 'bg-green-100 text-green-800' :
                  task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  task.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {task.priority}
                </span>
                {task.due_date && (
                  <span className="text-xs text-gray-500">
                    Due: {new Date(task.due_date).toLocaleDateString()}
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 mb-3">{task.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Project:</span>
                  <span>{task.project_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Assignee:</span>
                  <span>{task.assignee_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Est. Hours:</span>
                  <span>{task.estimated_hours}h</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Actual Hours:</span>
                  <span>{task.actual_hours}h</span>
                </div>
                
                {task.labels.length > 0 && (
                  <div className="mt-2">
                    <span className="font-medium">Labels:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {task.labels.map((label, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {task.is_blocked && (
                <div className="mt-3 p-2 bg-red-100 text-red-800 rounded text-sm">
                  This task is blocked
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage Task</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;