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
import { Project } from '@/types/database';
import { TaskStatus, TaskPriority, ProjectStatus } from '@/types/database';

// Mock service for projects
const mockProjects = [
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
  }
] as Project[];

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [newProject, setNewProject] = useState<Omit<Project, 'id' | 'created_at' | 'updated_at' | 'progress'>>({
    division_id: '1',
    name: '',
    description: '',
    type: 'project',
    status: 'planning',
    priority: 'medium',
    start_date: '',
    end_date: '',
    budget: 0,
    actual_cost: 0,
    owner_id: '',
    pic_id: '',
    coordinator_id: '',
  });

  const handleAddProject = () => {
    const project: Project = {
      ...newProject,
      id: `project-${Date.now()}`,
      progress: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setProjects([...projects, project]);
    setNewProject({
      division_id: '1',
      name: '',
      description: '',
      type: 'project',
      status: 'planning',
      priority: 'medium',
      start_date: '',
      end_date: '',
      budget: 0,
      actual_cost: 0,
      owner_id: '',
      pic_id: '',
      coordinator_id: '',
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Projects</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Project</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Project</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Project Name</Label>
                <Input 
                  id="name" 
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="type">Type</Label>
                <Input 
                  id="type" 
                  value={newProject.type}
                  onChange={(e) => setNewProject({...newProject, type: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="division">Division ID</Label>
                <Input 
                  id="division" 
                  value={newProject.division_id}
                  onChange={(e) => setNewProject({...newProject, division_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={newProject.status}
                  onChange={(e) => setNewProject({...newProject, status: e.target.value as ProjectStatus})}
                  className="w-full p-2 border rounded"
                >
                  <option value="planning">Planning</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <select
                  id="priority"
                  value={newProject.priority}
                  onChange={(e) => setNewProject({...newProject, priority: e.target.value as TaskPriority})}
                  className="w-full p-2 border rounded"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div>
                <Label htmlFor="owner">Owner ID</Label>
                <Input 
                  id="owner" 
                  value={newProject.owner_id}
                  onChange={(e) => setNewProject({...newProject, owner_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="pic">PIC ID</Label>
                <Input 
                  id="pic" 
                  value={newProject.pic_id}
                  onChange={(e) => setNewProject({...newProject, pic_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="coordinator">Coordinator ID</Label>
                <Input 
                  id="coordinator" 
                  value={newProject.coordinator_id}
                  onChange={(e) => setNewProject({...newProject, coordinator_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="start_date">Start Date</Label>
                <Input 
                  id="start_date" 
                  type="date"
                  value={newProject.start_date}
                  onChange={(e) => setNewProject({...newProject, start_date: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="end_date">End Date</Label>
                <Input 
                  id="end_date" 
                  type="date"
                  value={newProject.end_date}
                  onChange={(e) => setNewProject({...newProject, end_date: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="budget">Budget</Label>
                <Input 
                  id="budget" 
                  type="number"
                  value={newProject.budget}
                  onChange={(e) => setNewProject({...newProject, budget: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="actual_cost">Actual Cost</Label>
                <Input 
                  id="actual_cost" 
                  type="number"
                  value={newProject.actual_cost}
                  onChange={(e) => setNewProject({...newProject, actual_cost: parseFloat(e.target.value)})}
                />
              </div>
            </div>
            <div className="col-span-2 mt-4">
              <Label htmlFor="description">Description</Label>
              <Input 
                id="description" 
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
              />
            </div>
            <DialogFooter>
              <Button onClick={handleAddProject}>Add Project</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <Card key={project.id}>
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  project.status === 'active' ? 'bg-blue-100 text-blue-800' :
                  project.status === 'planning' ? 'bg-yellow-100 text-yellow-800' :
                  project.status === 'completed' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {project.status}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  project.priority === 'low' ? 'bg-green-100 text-green-800' :
                  project.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  project.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {project.priority}
                </span>
              </div>
              
              <p className="text-gray-600 mb-3">{project.description}</p>
              
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Division ID:</span> {project.division_id}</p>
                <p><span className="font-medium">Owner ID:</span> {project.owner_id}</p>
                <p><span className="font-medium">PIC ID:</span> {project.pic_id}</p>
                <p><span className="font-medium">Budget:</span> ${project.budget?.toLocaleString()}</p>
                <p><span className="font-medium">Actual Cost:</span> ${project.actual_cost?.toLocaleString()}</p>
                
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage Project</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;