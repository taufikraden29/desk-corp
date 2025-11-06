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
import { Company } from '@/types/database';

// Mock service for companies (as workspaces)
const mockWorkspaces = [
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
] as Company[];

const WorkspacesPage = () => {
  const [workspaces, setWorkspaces] = useState<Company[]>(mockWorkspaces);
  const [newWorkspace, setNewWorkspace] = useState<Omit<Company, 'id' | 'created_at' | 'updated_at'>>({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    settings: { taskPrefix: 'WSK', timeTracking: true }
  });

  const handleAddWorkspace = () => {
    const workspace: Company = {
      ...newWorkspace,
      id: `workspace-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setWorkspaces([...workspaces, workspace]);
    setNewWorkspace({
      name: '',
      description: '',
      address: '',
      phone: '',
      email: '',
      settings: { taskPrefix: 'WSK', timeTracking: true }
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Workspaces</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Workspace</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Workspace</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Workspace Name</Label>
                <Input 
                  id="name" 
                  value={newWorkspace.name}
                  onChange={(e) => setNewWorkspace({...newWorkspace, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  value={newWorkspace.email}
                  onChange={(e) => setNewWorkspace({...newWorkspace, email: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description" 
                  value={newWorkspace.description}
                  onChange={(e) => setNewWorkspace({...newWorkspace, description: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input 
                  id="phone" 
                  value={newWorkspace.phone}
                  onChange={(e) => setNewWorkspace({...newWorkspace, phone: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input 
                  id="address" 
                  value={newWorkspace.address}
                  onChange={(e) => setNewWorkspace({...newWorkspace, address: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="taskPrefix">Task Prefix</Label>
                <Input 
                  id="taskPrefix" 
                  value={newWorkspace.settings.taskPrefix}
                  onChange={(e) => setNewWorkspace({
                    ...newWorkspace, 
                    settings: {...newWorkspace.settings, taskPrefix: e.target.value}
                  })}
                />
              </div>
              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="timeTracking"
                    checked={newWorkspace.settings.timeTracking}
                    onChange={(e) => setNewWorkspace({
                      ...newWorkspace, 
                      settings: {...newWorkspace.settings, timeTracking: e.target.checked}
                    })}
                  />
                  <Label htmlFor="timeTracking">Enable Time Tracking</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddWorkspace}>Add Workspace</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workspaces.map(workspace => (
          <Card key={workspace.id}>
            <CardHeader>
              <CardTitle>{workspace.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-2">{workspace.description}</p>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Email:</span> {workspace.email}</p>
                <p><span className="font-medium">Phone:</span> {workspace.phone}</p>
                <p><span className="font-medium">Address:</span> {workspace.address}</p>
                <p><span className="font-medium">Task Prefix:</span> {workspace.settings.taskPrefix}</p>
                <p><span className="font-medium">Time Tracking:</span> {workspace.settings.timeTracking ? 'Enabled' : 'Disabled'}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage Workspace</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WorkspacesPage;