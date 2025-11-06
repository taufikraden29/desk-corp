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
import { DelegationHistory, Task, TaskStatus } from '@/types/database';

// Mock service for delegation history
const mockDelegationHistory = [
  {
    id: '1',
    task_id: '2',
    from_user_id: 'user-3',
    to_user_id: 'user-4',
    delegated_by: 'user-1',
    reason: 'Original assignee on vacation',
    notes: 'Temporary delegation until original assignee returns',
    delegated_at: '2023-10-10T09:00:00Z',
    status: 'in_progress',
    created_at: '2023-10-10T09:00:00Z'
  }
] as DelegationHistory[];

const DelegationPage = () => {
  const [delegations, setDelegations] = useState<DelegationHistory[]>(mockDelegationHistory);
  const [newDelegation, setNewDelegation] = useState<Omit<DelegationHistory, 'id' | 'created_at' | 'status'>>({
    task_id: '',
    from_user_id: '',
    to_user_id: '',
    delegated_by: 'user-1',
    reason: '',
    notes: '',
    delegated_at: new Date().toISOString(),
  });

  const handleAddDelegation = () => {
    const delegation: DelegationHistory = {
      ...newDelegation,
      id: `delegation-${Date.now()}`,
      status: 'in_progress', // Default status for new delegations
      created_at: new Date().toISOString()
    };
    
    setDelegations([...delegations, delegation]);
    setNewDelegation({
      task_id: '',
      from_user_id: '',
      to_user_id: '',
      delegated_by: 'user-1',
      reason: '',
      notes: '',
      delegated_at: new Date().toISOString(),
    });
  };

  const completeDelegation = (id: string) => {
    setDelegations(delegations.map(d => 
      d.id === id ? { ...d, status: 'done' } : d
    ));
  };

  const cancelDelegation = (id: string) => {
    setDelegations(delegations.map(d => 
      d.id === id ? { ...d, status: 'todo' } : d  // Use 'todo' instead of 'cancelled'
    ));
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Delegation Management</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Create Delegation</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Delegation</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="task_id">Task ID</Label>
                <Input 
                  id="task_id" 
                  value={newDelegation.task_id}
                  onChange={(e) => setNewDelegation({...newDelegation, task_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="from_user_id">From User ID</Label>
                <Input 
                  id="from_user_id" 
                  value={newDelegation.from_user_id}
                  onChange={(e) => setNewDelegation({...newDelegation, from_user_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="to_user_id">To User ID</Label>
                <Input 
                  id="to_user_id" 
                  value={newDelegation.to_user_id}
                  onChange={(e) => setNewDelegation({...newDelegation, to_user_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="delegated_by">Delegated By</Label>
                <Input 
                  id="delegated_by" 
                  value={newDelegation.delegated_by}
                  onChange={(e) => setNewDelegation({...newDelegation, delegated_by: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="reason">Reason</Label>
                <Input 
                  id="reason" 
                  value={newDelegation.reason}
                  onChange={(e) => setNewDelegation({...newDelegation, reason: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="notes">Notes</Label>
                <Input 
                  id="notes" 
                  value={newDelegation.notes}
                  onChange={(e) => setNewDelegation({...newDelegation, notes: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="delegated_at">Delegated At</Label>
                <Input 
                  id="delegated_at" 
                  type="datetime-local"
                  value={newDelegation.delegated_at.slice(0, 16)} // Format to YYYY-MM-DDTHH:MM
                  onChange={(e) => setNewDelegation({...newDelegation, delegated_at: e.target.value + ':00'})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddDelegation}>Create Delegation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {delegations.map(delegation => (
          <Card key={delegation.id}>
            <CardHeader>
              <CardTitle>Delegation: Task {delegation.task_id}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">From:</span>
                  <span>{delegation.from_user_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">To:</span>
                  <span>{delegation.to_user_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Delegated By:</span>
                  <span>{delegation.delegated_by}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{new Date(delegation.delegated_at).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    delegation.status === 'done' ? 'bg-green-100 text-green-800' :
                    delegation.status === 'todo' ? 'bg-red-100 text-red-800' : // Using todo to represent cancelled
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {delegation.status.replace('_', ' ')}
                  </span>
                </div>
                <div>
                  <span className="font-medium">Reason:</span>
                  <p className="mt-1">{delegation.reason}</p>
                </div>
                {delegation.notes && (
                  <div>
                    <span className="font-medium">Notes:</span>
                    <p className="mt-1">{delegation.notes}</p>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex space-x-2">
              {delegation.status === 'in_progress' && (
                <>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => completeDelegation(delegation.id)}
                  >
                    Complete
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => cancelDelegation(delegation.id)}
                  >
                    Cancel
                  </Button>
                </>
              )}
              <Button variant="outline" className="w-full">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DelegationPage;