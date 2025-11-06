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
import { Division } from '@/types/database';

// Mock service for divisions
const mockDivisions = [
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
] as Division[];

const DivisionsPage = () => {
  const [divisions, setDivisions] = useState<Division[]>(mockDivisions);
  const [newDivision, setNewDivision] = useState<Omit<Division, 'id' | 'created_at' | 'updated_at'>>({
    company_id: '1',
    name: '',
    description: '',
    manager_id: '',
    color: '#3498db',
    budget: 0,
  });

  const handleAddDivision = () => {
    const division: Division = {
      ...newDivision,
      id: `division-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setDivisions([...divisions, division]);
    setNewDivision({
      company_id: '1',
      name: '',
      description: '',
      manager_id: '',
      color: '#3498db',
      budget: 0,
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Divisions</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Division</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Division</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Division Name</Label>
                <Input 
                  id="name" 
                  value={newDivision.name}
                  onChange={(e) => setNewDivision({...newDivision, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="company">Company ID</Label>
                <Input 
                  id="company" 
                  value={newDivision.company_id}
                  onChange={(e) => setNewDivision({...newDivision, company_id: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description" 
                  value={newDivision.description}
                  onChange={(e) => setNewDivision({...newDivision, description: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="manager">Manager ID</Label>
                <Input 
                  id="manager" 
                  value={newDivision.manager_id}
                  onChange={(e) => setNewDivision({...newDivision, manager_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="color">Color</Label>
                <Input 
                  id="color" 
                  type="color"
                  value={newDivision.color}
                  onChange={(e) => setNewDivision({...newDivision, color: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="budget">Budget</Label>
                <Input 
                  id="budget" 
                  type="number"
                  value={newDivision.budget}
                  onChange={(e) => setNewDivision({...newDivision, budget: parseFloat(e.target.value)})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddDivision}>Add Division</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {divisions.map(division => (
          <Card key={division.id}>
            <CardHeader>
              <CardTitle className="flex justify-between">
                <span>{division.name}</span>
                <span 
                  className="w-4 h-4 rounded-full inline-block" 
                  style={{ backgroundColor: division.color }}
                ></span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-2">{division.description}</p>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Company ID:</span> {division.company_id}</p>
                <p><span className="font-medium">Manager ID:</span> {division.manager_id}</p>
                <p><span className="font-medium">Budget:</span> ${division.budget?.toLocaleString()}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage Division</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DivisionsPage;