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
import { EmployeePerformance, PerformanceRating } from '@/types/database';

// Mock service for employee performance
const mockPerformanceReviews = [
  {
    id: '1',
    user_id: 'user-1',
    division_id: '1',
    review_period: '2023-09',
    tasks_completed: 25,
    tasks_assigned: 28,
    on_time_completion_rate: 92.5,
    quality_rating: 'exceeds',
    productivity_rating: 'exceeds',
    teamwork_rating: 'meets_expectations',
    overall_rating: 'exceeds',
    notes: 'Excellent performance this quarter',
    reviewer_id: 'user-2',
    created_at: '2023-10-01T00:00:00Z',
    updated_at: '2023-10-01T00:00:00Z'
  }
] as EmployeePerformance[];

const PerformancePage = () => {
  const [performanceReviews, setPerformanceReviews] = useState<EmployeePerformance[]>(mockPerformanceReviews);
  const [newReview, setNewReview] = useState<Omit<EmployeePerformance, 'id' | 'created_at' | 'updated_at'>>({
    user_id: '',
    review_period: new Date().toISOString().slice(0, 7), // YYYY-MM format
    tasks_completed: 0,
    tasks_assigned: 0,
    on_time_completion_rate: 0,
    quality_rating: 'meets_expectations',
    productivity_rating: 'meets_expectations',
    teamwork_rating: 'meets_expectations',
    overall_rating: 'meets_expectations',
    notes: '',
    reviewer_id: 'user-1',
    division_id: '1',
  });

  const handleAddReview = () => {
    const review: EmployeePerformance = {
      ...newReview,
      id: `review-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setPerformanceReviews([...performanceReviews, review]);
    setNewReview({
      user_id: '',
      review_period: new Date().toISOString().slice(0, 7), // YYYY-MM format
      tasks_completed: 0,
      tasks_assigned: 0,
      on_time_completion_rate: 0,
      quality_rating: 'meets_expectations',
      productivity_rating: 'meets_expectations',
      teamwork_rating: 'meets_expectations',
      overall_rating: 'meets_expectations',
      notes: '',
      reviewer_id: 'user-1',
      division_id: '1',
    });
  };

  const getRatingColor = (rating: PerformanceRating | undefined) => {
    switch(rating) {
      case 'poor': return 'bg-red-100 text-red-800';
      case 'needs_improvement': return 'bg-orange-100 text-orange-800';
      case 'meets_expectations': return 'bg-blue-100 text-blue-800';
      case 'exceeds': return 'bg-green-100 text-green-800';
      case 'outstanding': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRatingLabel = (rating: PerformanceRating | undefined) => {
    switch(rating) {
      case 'poor': return 'Poor';
      case 'needs_improvement': return 'Needs Improvement';
      case 'meets_expectations': return 'Meets Expectations';
      case 'exceeds': return 'Exceeds';
      case 'outstanding': return 'Outstanding';
      default: return rating || 'Not Rated';
    }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Performance Tracking</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Performance Review</Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Add New Performance Review</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
              <div>
                <Label htmlFor="user_id">User ID</Label>
                <Input 
                  id="user_id" 
                  value={newReview.user_id}
                  onChange={(e) => setNewReview({...newReview, user_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="division_id">Division ID</Label>
                <Input 
                  id="division_id" 
                  value={newReview.division_id}
                  onChange={(e) => setNewReview({...newReview, division_id: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="review_period">Review Period (YYYY-MM)</Label>
                <Input 
                  id="review_period" 
                  type="month"
                  value={newReview.review_period}
                  onChange={(e) => setNewReview({...newReview, review_period: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="tasks_completed">Tasks Completed</Label>
                <Input 
                  id="tasks_completed" 
                  type="number"
                  value={newReview.tasks_completed}
                  onChange={(e) => setNewReview({...newReview, tasks_completed: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="tasks_assigned">Tasks Assigned</Label>
                <Input 
                  id="tasks_assigned" 
                  type="number"
                  value={newReview.tasks_assigned}
                  onChange={(e) => setNewReview({...newReview, tasks_assigned: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="on_time_completion_rate">On-Time Completion Rate (%)</Label>
                <Input 
                  id="on_time_completion_rate" 
                  type="number"
                  step="0.01"
                  value={newReview.on_time_completion_rate}
                  onChange={(e) => setNewReview({...newReview, on_time_completion_rate: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="quality_rating">Quality Rating</Label>
                <select
                  id="quality_rating"
                  value={newReview.quality_rating}
                  onChange={(e) => setNewReview({...newReview, quality_rating: e.target.value as PerformanceRating})}
                  className="w-full p-2 border rounded"
                >
                  <option value="poor">Poor</option>
                  <option value="needs_improvement">Needs Improvement</option>
                  <option value="meets_expectations">Meets Expectations</option>
                  <option value="exceeds">Exceeds</option>
                  <option value="outstanding">Outstanding</option>
                </select>
              </div>
              <div>
                <Label htmlFor="productivity_rating">Productivity Rating</Label>
                <select
                  id="productivity_rating"
                  value={newReview.productivity_rating}
                  onChange={(e) => setNewReview({...newReview, productivity_rating: e.target.value as PerformanceRating})}
                  className="w-full p-2 border rounded"
                >
                  <option value="poor">Poor</option>
                  <option value="needs_improvement">Needs Improvement</option>
                  <option value="meets_expectations">Meets Expectations</option>
                  <option value="exceeds">Exceeds</option>
                  <option value="outstanding">Outstanding</option>
                </select>
              </div>
              <div>
                <Label htmlFor="teamwork_rating">Teamwork Rating</Label>
                <select
                  id="teamwork_rating"
                  value={newReview.teamwork_rating}
                  onChange={(e) => setNewReview({...newReview, teamwork_rating: e.target.value as PerformanceRating})}
                  className="w-full p-2 border rounded"
                >
                  <option value="poor">Poor</option>
                  <option value="needs_improvement">Needs Improvement</option>
                  <option value="meets_expectations">Meets Expectations</option>
                  <option value="exceeds">Exceeds</option>
                  <option value="outstanding">Outstanding</option>
                </select>
              </div>
              <div>
                <Label htmlFor="overall_rating">Overall Rating</Label>
                <select
                  id="overall_rating"
                  value={newReview.overall_rating}
                  onChange={(e) => setNewReview({...newReview, overall_rating: e.target.value as PerformanceRating})}
                  className="w-full p-2 border rounded"
                >
                  <option value="poor">Poor</option>
                  <option value="needs_improvement">Needs Improvement</option>
                  <option value="meets_expectations">Meets Expectations</option>
                  <option value="exceeds">Exceeds</option>
                  <option value="outstanding">Outstanding</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="notes">Notes</Label>
                <Input 
                  id="notes" 
                  value={newReview.notes}
                  onChange={(e) => setNewReview({...newReview, notes: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="reviewer_id">Reviewer ID</Label>
                <Input 
                  id="reviewer_id" 
                  value={newReview.reviewer_id}
                  onChange={(e) => setNewReview({...newReview, reviewer_id: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddReview}>Add Performance Review</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {performanceReviews.map(review => (
          <Card key={review.id}>
            <CardHeader>
              <CardTitle>Performance Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="font-medium">User ID:</span>
                  <span>{review.user_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Period:</span>
                  <span>{review.review_period}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Tasks:</span>
                  <span>{review.tasks_completed}/{review.tasks_assigned}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">On-time Rate:</span>
                  <span>{review.on_time_completion_rate}%</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Quality:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getRatingColor(review.quality_rating || 'meets_expectations')}`}>
                    {getRatingLabel(review.quality_rating || 'meets_expectations')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Productivity:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getRatingColor(review.productivity_rating || 'meets_expectations')}`}>
                    {getRatingLabel(review.productivity_rating || 'meets_expectations')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Teamwork:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getRatingColor(review.teamwork_rating || 'meets_expectations')}`}>
                    {getRatingLabel(review.teamwork_rating || 'meets_expectations')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Overall:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getRatingColor(review.overall_rating || 'meets_expectations')}`}>
                    {getRatingLabel(review.overall_rating || 'meets_expectations')}
                  </span>
                </div>
              </div>
              
              {review.notes && (
                <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
                  <p className="font-medium">Notes:</p>
                  <p>{review.notes}</p>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PerformancePage;