'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  Home, 
  Bell, 
  Globe,
  Camera,
  Edit,
  Save,
  X
} from 'lucide-react';
import { Account } from '@/types/database';
import { useAuth } from '@/contexts/AuthContext';

// Mock service for account details
const mockAccount: Account = {
  id: 'user-1',
  user_id: 'auth-user-123',
  full_name: 'John Doe',
  phone: '+6281234567890',
  avatar_url: '',
  job_title: 'Senior Software Engineer',
  department: 'Information Technology',
  employee_id: 'EMP001',
  hire_date: '2023-01-15',
  date_of_birth: '1990-05-15',
  address: 'Jl. Contoh No. 123, Jakarta',
  emergency_contact: {
    name: 'Jane Doe',
    relationship: 'Spouse',
    phone: '+6281234567891'
  },
  preferences: {
    notifications: true,
    language: 'en',
    theme: 'light'
  },
  is_active: true,
  last_login: '2023-10-15T08:30:00Z',
  created_at: '2023-01-15T00:00:00Z',
  updated_at: '2023-10-15T08:30:00Z'
};

const UserProfilePage = () => {
  const { user } = useAuth(); // Use authentication context
  const [account, setAccount] = useState<Account>(mockAccount);
  const [isEditing, setIsEditing] = useState(false);
  const [editableAccount, setEditableAccount] = useState<Account>(mockAccount);

  const handleEdit = () => {
    setEditableAccount({ ...account });
    setIsEditing(true);
  };

  const handleSave = () => {
    setAccount({ ...editableAccount });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditableAccount({ ...account });
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof Account, value: any) => {
    setEditableAccount(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePreferencesChange = (field: keyof Account['preferences'], value: any) => {
    setEditableAccount(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value
      }
    }));
  };

  const handleEmergencyContactChange = (field: keyof Account['emergency_contact'], value: any) => {
    setEditableAccount(prev => ({
      ...prev,
      emergency_contact: {
        ...prev.emergency_contact,
        [field]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
              <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
            </div>
            {isEditing ? (
              <div className="flex space-x-3">
                <Button variant="outline" onClick={handleCancel}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            ) : (
              <Button onClick={handleEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="relative mx-auto mb-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                      {account.full_name.charAt(0)}
                    </div>
                    {isEditing && (
                      <Button 
                        size="sm" 
                        className="absolute bottom-0 right-0 rounded-full p-2 bg-white shadow-md"
                      >
                        <Camera className="h-4 w-4 text-gray-600" />
                      </Button>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{account.full_name}</h2>
                  <p className="text-gray-600">{account.job_title}</p>
                  <p className="text-gray-500 text-sm">{account.department}</p>
                  
                  <div className="mt-4 flex justify-center space-x-2">
                    <Badge variant="secondary">{account.employee_id}</Badge>
                    <Badge variant={account.is_active ? "default" : "outline"}>
                      {account.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info Card */}
            <Card className="mt-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-600">{user?.email || 'john.doe@example.com'}</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-600">{isEditing ? (
                    <Input
                      value={editableAccount.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-32"
                    />
                  ) : (
                    account.phone
                  )}</span>
                </div>
                <div className="flex items-center">
                  <Home className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-600">{isEditing ? (
                    <Input
                      value={editableAccount.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="w-32"
                    />
                  ) : (
                    account.address
                  )}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info Card */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="full_name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="full_name"
                      value={editableAccount.full_name}
                      onChange={(e) => handleInputChange('full_name', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.full_name}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="job_title">Job Title</Label>
                  {isEditing ? (
                    <Input
                      id="job_title"
                      value={editableAccount.job_title}
                      onChange={(e) => handleInputChange('job_title', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.job_title}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="department">Department</Label>
                  {isEditing ? (
                    <Input
                      id="department"
                      value={editableAccount.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.department}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="employee_id">Employee ID</Label>
                  {isEditing ? (
                    <Input
                      id="employee_id"
                      value={editableAccount.employee_id}
                      onChange={(e) => handleInputChange('employee_id', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.employee_id}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="hire_date">Hire Date</Label>
                  {isEditing ? (
                    <Input
                      id="hire_date"
                      type="date"
                      value={editableAccount.hire_date}
                      onChange={(e) => handleInputChange('hire_date', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.hire_date}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="date_of_birth">Date of Birth</Label>
                  {isEditing ? (
                    <Input
                      id="date_of_birth"
                      type="date"
                      value={editableAccount.date_of_birth}
                      onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.date_of_birth}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Preferences Card */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Preferences</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>Notifications</Label>
                  <div className="flex items-center mt-1 space-x-2">
                    <input
                      type="checkbox"
                      id="notifications"
                      checked={isEditing ? editableAccount.preferences.notifications : account.preferences.notifications}
                      onChange={(e) => handlePreferencesChange('notifications', e.target.checked)}
                      disabled={!isEditing}
                      className="h-4 w-4 text-blue-600 rounded"
                    />
                    <span className="text-gray-700">Enable notifications</span>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="language">Language</Label>
                  {isEditing ? (
                    <select
                      id="language"
                      value={editableAccount.preferences.language}
                      onChange={(e) => handlePreferencesChange('language', e.target.value)}
                      className="w-full p-2 border rounded mt-1"
                    >
                      <option value="en">English</option>
                      <option value="id">Indonesian</option>
                      <option value="es">Spanish</option>
                    </select>
                  ) : (
                    <p className="mt-1 text-gray-900 capitalize">{account.preferences.language}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="theme">Theme</Label>
                  {isEditing ? (
                    <select
                      id="theme"
                      value={editableAccount.preferences.theme}
                      onChange={(e) => handlePreferencesChange('theme', e.target.value)}
                      className="w-full p-2 border rounded mt-1"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  ) : (
                    <p className="mt-1 text-gray-900 capitalize">{account.preferences.theme}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact Card */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="em_name">Contact Name</Label>
                  {isEditing ? (
                    <Input
                      id="em_name"
                      value={editableAccount.emergency_contact?.name || ''}
                      onChange={(e) => handleEmergencyContactChange('name', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.emergency_contact?.name}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="em_relationship">Relationship</Label>
                  {isEditing ? (
                    <Input
                      id="em_relationship"
                      value={editableAccount.emergency_contact?.relationship || ''}
                      onChange={(e) => handleEmergencyContactChange('relationship', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.emergency_contact?.relationship}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="em_phone">Contact Phone</Label>
                  {isEditing ? (
                    <Input
                      id="em_phone"
                      value={editableAccount.emergency_contact?.phone || ''}
                      onChange={(e) => handleEmergencyContactChange('phone', e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{account.emergency_contact?.phone}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Account Info Card */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Account Information</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>User ID</Label>
                  <p className="mt-1 text-gray-900">{account.user_id}</p>
                </div>
                
                <div>
                  <Label>Account Created</Label>
                  <p className="mt-1 text-gray-900">{new Date(account.created_at).toLocaleDateString()}</p>
                </div>
                
                <div>
                  <Label>Last Login</Label>
                  <p className="mt-1 text-gray-900">{account.last_login ? new Date(account.last_login).toLocaleString() : 'N/A'}</p>
                </div>
                
                <div>
                  <Label>Status</Label>
                  <div className="mt-1">
                    <Badge variant={account.is_active ? "default" : "outline"}>
                      {account.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;