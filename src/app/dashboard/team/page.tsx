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
import { CompanyUser } from '@/types/database';

// Mock service for company users
const mockCompanyUsers = [
  {
    id: '1',
    company_id: '1',
    user_id: 'user-1',
    role: 'owner',
    division_id: '1',
    position: 'CEO',
    join_date: '2023-01-15',
    is_active: true,
    created_at: '2023-01-15T00:00:00Z',
  }
] as CompanyUser[];

const TeamPage = () => {
  const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>(mockCompanyUsers);
  const [newCompanyUser, setNewCompanyUser] = useState<Omit<CompanyUser, 'id' | 'created_at'>>({
    company_id: '1',
    user_id: '',
    role: 'staff',
    division_id: '1',
    position: '',
    join_date: new Date().toISOString().split('T')[0],
    is_active: true,
  });

  const handleAddCompanyUser = () => {
    const companyUser: CompanyUser = {
      ...newCompanyUser,
      id: `company-user-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    
    setCompanyUsers([...companyUsers, companyUser]);
    setNewCompanyUser({
      company_id: '1',
      user_id: '',
      role: 'staff',
      division_id: '1',
      position: '',
      join_date: new Date().toISOString().split('T')[0],
      is_active: true,
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Team</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Team Member</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Team Member</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="user_id">User ID</Label>
                <Input 
                  id="user_id" 
                  value={newCompanyUser.user_id}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, user_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="company_id">Company ID</Label>
                <Input 
                  id="company_id" 
                  value={newCompanyUser.company_id}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, company_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="role">Role</Label>
                <select
                  id="role"
                  value={newCompanyUser.role}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, role: e.target.value as any})}
                  className="w-full p-2 border rounded"
                >
                  <option value="superadmin">Super Admin</option>
                  <option value="owner">Owner</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                </select>
              </div>
              <div>
                <Label htmlFor="division_id">Division ID</Label>
                <Input 
                  id="division_id" 
                  value={newCompanyUser.division_id}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, division_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="position">Position</Label>
                <Input 
                  id="position" 
                  value={newCompanyUser.position}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, position: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="join_date">Join Date</Label>
                <Input 
                  id="join_date" 
                  type="date"
                  value={newCompanyUser.join_date}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, join_date: e.target.value})}
                />
              </div>
              <div className="col-span-2 flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={newCompanyUser.is_active}
                  onChange={(e) => setNewCompanyUser({...newCompanyUser, is_active: e.target.checked})}
                />
                <Label htmlFor="is_active">Is Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddCompanyUser}>Add Team Member</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companyUsers.map(user => (
          <Card key={user.id}>
            <CardHeader>
              <CardTitle className="flex justify-between">
                <span>{user.position}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  user.role === 'superadmin' ? 'bg-purple-100 text-purple-800' :
                  user.role === 'owner' ? 'bg-red-100 text-red-800' :
                  user.role === 'manager' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {user.role}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">User ID:</span> {user.user_id}</p>
                <p><span className="font-medium">Company ID:</span> {user.company_id}</p>
                <p><span className="font-medium">Division ID:</span> {user.division_id}</p>
                <p><span className="font-medium">Join Date:</span> {user.join_date}</p>
                <p><span className="font-medium">Status:</span> {user.is_active ? 'Active' : 'Inactive'}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Manage User</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeamPage;