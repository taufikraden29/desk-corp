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

// Mock service for companies
const mockCompanies = [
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

const CompaniesPage = () => {
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);
  const [newCompany, setNewCompany] = useState<Omit<Company, 'id' | 'created_at' | 'updated_at'>>({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    settings: { taskPrefix: 'TSK', timeTracking: true }
  });

  const handleAddCompany = () => {
    const company: Company = {
      ...newCompany,
      id: `company-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setCompanies([...companies, company]);
    setNewCompany({
      name: '',
      description: '',
      address: '',
      phone: '',
      email: '',
      settings: { taskPrefix: 'TSK', timeTracking: true }
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Companies</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Company</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Company</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Company Name</Label>
                <Input 
                  id="name" 
                  value={newCompany.name}
                  onChange={(e) => setNewCompany({...newCompany, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  value={newCompany.email}
                  onChange={(e) => setNewCompany({...newCompany, email: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description" 
                  value={newCompany.description}
                  onChange={(e) => setNewCompany({...newCompany, description: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input 
                  id="phone" 
                  value={newCompany.phone}
                  onChange={(e) => setNewCompany({...newCompany, phone: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input 
                  id="address" 
                  value={newCompany.address}
                  onChange={(e) => setNewCompany({...newCompany, address: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="taskPrefix">Task Prefix</Label>
                <Input 
                  id="taskPrefix" 
                  value={newCompany.settings.taskPrefix}
                  onChange={(e) => setNewCompany({
                    ...newCompany, 
                    settings: {...newCompany.settings, taskPrefix: e.target.value}
                  })}
                />
              </div>
              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="timeTracking"
                    checked={newCompany.settings.timeTracking}
                    onChange={(e) => setNewCompany({
                      ...newCompany, 
                      settings: {...newCompany.settings, timeTracking: e.target.checked}
                    })}
                  />
                  <Label htmlFor="timeTracking">Enable Time Tracking</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddCompany}>Add Company</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map(company => (
          <Card key={company.id}>
            <CardHeader>
              <CardTitle>{company.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-2">{company.description}</p>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Email:</span> {company.email}</p>
                <p><span className="font-medium">Phone:</span> {company.phone}</p>
                <p><span className="font-medium">Address:</span> {company.address}</p>
                <p><span className="font-medium">Task Prefix:</span> {company.settings.taskPrefix}</p>
                <p><span className="font-medium">Time Tracking:</span> {company.settings.timeTracking ? 'Enabled' : 'Disabled'}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage Company</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompaniesPage;