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
import { TimeEntry } from '@/types/database';

// Mock service for time entries
const mockTimeEntries = [
  {
    id: '1',
    user_id: 'user-1',
    task_id: '1',
    project_id: '1',
    start_time: '2023-10-15T09:00:00Z',
    end_time: '2023-10-15T12:30:00Z',
    duration_minutes: 210,
    description: 'Implemented responsive layout',
    billable: true,
    created_at: '2023-10-15T09:00:00Z'
  },
  {
    id: '2',
    user_id: 'user-1',
    task_id: '2',
    project_id: '1',
    start_time: '2023-10-15T13:00:00Z',
    end_time: '2023-10-15T16:45:00Z',
    duration_minutes: 225,
    description: 'Reviewed code changes',
    billable: true,
    created_at: '2023-10-15T13:00:00Z'
  }
] as TimeEntry[];

const TimeTrackingPage = () => {
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(mockTimeEntries);
  const [newEntry, setNewEntry] = useState<Omit<TimeEntry, 'id' | 'created_at'>>({
    user_id: 'user-1',
    task_id: '',
    project_id: '',
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    duration_minutes: 0,
    description: '',
    billable: true,
  });

  const handleAddEntry = () => {
    const entry: TimeEntry = {
      ...newEntry,
      id: `time-entry-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    
    setTimeEntries([...timeEntries, entry]);
    setNewEntry({
      user_id: 'user-1',
      task_id: '',
      project_id: '',
      start_time: new Date().toISOString(),
      end_time: new Date().toISOString(),
      duration_minutes: 0,
      description: '',
      billable: true,
    });
  };

  // Calculate total hours
  const totalHours = timeEntries.reduce((total, entry) => total + (entry.duration_minutes || 0), 0) / 60;

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Time Tracking</h1>
        <div className="text-lg font-semibold">
          Total: {Math.floor(totalHours)}h {Math.round((totalHours - Math.floor(totalHours)) * 60)}m
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Time Entry</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Time Entry</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="user_id">User ID</Label>
                <Input 
                  id="user_id" 
                  value={newEntry.user_id}
                  onChange={(e) => setNewEntry({...newEntry, user_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="task_id">Task ID</Label>
                <Input 
                  id="task_id" 
                  value={newEntry.task_id}
                  onChange={(e) => setNewEntry({...newEntry, task_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="project_id">Project ID</Label>
                <Input 
                  id="project_id" 
                  value={newEntry.project_id}
                  onChange={(e) => setNewEntry({...newEntry, project_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="start_time">Start Time</Label>
                <Input 
                  id="start_time" 
                  type="datetime-local"
                  value={newEntry.start_time.slice(0, 16)} // Format to YYYY-MM-DDTHH:MM
                  onChange={(e) => setNewEntry({...newEntry, start_time: e.target.value + ':00'})}
                />
              </div>
              <div>
                <Label htmlFor="end_time">End Time</Label>
                <Input 
                  id="end_time" 
                  type="datetime-local"
                  value={newEntry.end_time ? newEntry.end_time.slice(0, 16) : ''} // Format to YYYY-MM-DDTHH:MM
                  onChange={(e) => setNewEntry({...newEntry, end_time: e.target.value + ':00'})}
                />
              </div>
              <div>
                <Label htmlFor="duration_minutes">Duration (minutes)</Label>
                <Input 
                  id="duration_minutes" 
                  type="number"
                  value={newEntry.duration_minutes}
                  onChange={(e) => setNewEntry({...newEntry, duration_minutes: parseInt(e.target.value)})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description" 
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
                />
              </div>
              <div className="col-span-2 flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="billable"
                  checked={newEntry.billable}
                  onChange={(e) => setNewEntry({...newEntry, billable: e.target.checked})}
                />
                <Label htmlFor="billable">Billable</Label>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddEntry}>Add Time Entry</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timeEntries.map(entry => {
          const start = new Date(entry.start_time);
          const end = new Date(entry.end_time || entry.start_time);
          const duration = entry.duration_minutes 
            ? entry.duration_minutes 
            : Math.floor((end.getTime() - start.getTime()) / 60000); // Difference in minutes
          
          return (
            <Card key={entry.id}>
              <CardHeader>
                <CardTitle>Time Entry</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">User ID:</span>
                    <span>{entry.user_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Project:</span>
                    <span>{entry.project_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Task:</span>
                    <span>{entry.task_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Start:</span>
                    <span>{start.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">End:</span>
                    <span>{end.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Duration:</span>
                    <span>{Math.floor(duration / 60)}h {duration % 60}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Billable:</span>
                    <span>{entry.billable ? 'Yes' : 'No'}</span>
                  </div>
                  {entry.description && (
                    <div>
                      <span className="font-medium">Description:</span>
                      <p className="mt-1">{entry.description}</p>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Edit Entry</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TimeTrackingPage;