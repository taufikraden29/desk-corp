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
import { Badge } from '@/components/ui/badge';
import { Notification, NotificationType } from '@/types/database';

// Mock service for notifications
const mockNotifications = [
  {
    id: '1',
    user_id: 'user-1',
    title: 'Task Assigned',
    message: 'You have been assigned to a new task "Implement responsive layout"',
    type: 'assignment',
    related_entity_type: 'task',
    related_entity_id: '2',
    is_read: false,
    created_at: '2023-10-15T08:30:00Z'
  },
  {
    id: '2',
    user_id: 'user-1',
    title: 'Deadline Approaching',
    message: 'The deadline for "Create wireframes" is approaching in 2 days',
    type: 'deadline',
    related_entity_type: 'task',
    related_entity_id: '1',
    is_read: true,
    created_at: '2023-10-14T15:45:00Z'
  },
  {
    id: '3',
    user_id: 'user-1',
    title: 'Project Update',
    message: 'The project "Website Redesign" status has been updated to "active"',
    type: 'system',
    related_entity_type: 'project',
    related_entity_id: '1',
    is_read: true,
    created_at: '2023-10-14T10:20:00Z'
  }
] as Notification[];

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [newNotification, setNewNotification] = useState<Omit<Notification, 'id' | 'created_at'>>({
    user_id: 'user-1',
    title: '',
    message: '',
    type: 'system',
    related_entity_type: '',
    related_entity_id: '',
    is_read: false,
  });

  const handleAddNotification = () => {
    const notification: Notification = {
      ...newNotification,
      id: `notification-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    
    setNotifications([notification, ...notifications]);
    setNewNotification({
      user_id: 'user-1',
      title: '',
      message: '',
      type: 'system',
      related_entity_type: '',
      related_entity_id: '',
      is_read: false,
    });
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, is_read: true } : n
    ));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, is_read: true })));
  };

  const getNotificationColor = (type: NotificationType) => {
    switch(type) {
      case 'assignment': return 'bg-blue-100 text-blue-800';
      case 'delegation': return 'bg-purple-100 text-purple-800';
      case 'deadline': return 'bg-orange-100 text-orange-800';
      case 'mention': return 'bg-green-100 text-green-800';
      case 'system': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNotificationLabel = (type: NotificationType) => {
    switch(type) {
      case 'assignment': return 'Assignment';
      case 'delegation': return 'Delegation';
      case 'deadline': return 'Deadline';
      case 'mention': return 'Mention';
      case 'system': return 'System';
      default: return type;
    }
  };

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <h1 className="text-3xl font-bold">Notifications</h1>
          {unreadCount > 0 && (
            <Badge className="ml-3" variant="destructive">{unreadCount} unread</Badge>
          )}
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={markAllAsRead}>
            Mark All as Read
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Create Notification</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Notification</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="user_id">User ID</Label>
                  <Input 
                    id="user_id" 
                    value={newNotification.user_id}
                    onChange={(e) => setNewNotification({...newNotification, user_id: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={newNotification.type}
                    onChange={(e) => setNewNotification({...newNotification, type: e.target.value as NotificationType})}
                    className="w-full p-2 border rounded"
                  >
                    <option value="assignment">Assignment</option>
                    <option value="delegation">Delegation</option>
                    <option value="deadline">Deadline</option>
                    <option value="mention">Mention</option>
                    <option value="system">System</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    value={newNotification.title}
                    onChange={(e) => setNewNotification({...newNotification, title: e.target.value})}
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Input 
                    id="message" 
                    value={newNotification.message}
                    onChange={(e) => setNewNotification({...newNotification, message: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="related_entity_type">Related Entity Type</Label>
                  <Input 
                    id="related_entity_type" 
                    value={newNotification.related_entity_type}
                    onChange={(e) => setNewNotification({...newNotification, related_entity_type: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="related_entity_id">Related Entity ID</Label>
                  <Input 
                    id="related_entity_id" 
                    value={newNotification.related_entity_id}
                    onChange={(e) => setNewNotification({...newNotification, related_entity_id: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddNotification}>Create Notification</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map(notification => (
          <Card 
            key={notification.id} 
            className={`${!notification.is_read ? 'border-l-4 border-l-blue-500 bg-blue-50' : ''}`}
          >
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center">
                    {notification.title}
                    {!notification.is_read && (
                      <Badge variant="secondary" className="ml-2 text-xs">New</Badge>
                    )}
                  </CardTitle>
                  <div className="flex items-center mt-1">
                    <span className={`text-xs px-2 py-1 rounded-full ${getNotificationColor(notification.type)}`}>
                      {getNotificationLabel(notification.type)}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">
                      {new Date(notification.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {!notification.is_read && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as Read
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => deleteNotification(notification.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <p>{notification.message}</p>
              {notification.related_entity_type && notification.related_entity_id && (
                <div className="mt-2 text-xs text-gray-500">
                  Related to: {notification.related_entity_type} - {notification.related_entity_id}
                </div>
              )}
            </CardContent>
            <CardFooter className="pt-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => markAsRead(notification.id)}
              >
                {!notification.is_read ? 'Mark as Read' : 'Mark as Unread'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium">No notifications</h3>
          <p className="text-gray-500">You're all caught up!</p>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;