import { useEffect, useState } from 'react';
import api from '@/services/api';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import type { Comment } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Paginated<T> {
  data: T[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

export default function AdminComments() {
  const [res, setRes] = useState<Paginated<Comment> | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<'all' | 'pending' | 'approved'>('pending');

  const load = () => api.get<Paginated<Comment>>(`/comments/admin?page=${page}&limit=20${status !== 'all' ? `&status=${status}` : ''}`).then((r) => setRes(r.data));

  useEffect(() => {
    load();
  }, [page, status]);

  const approve = async (id: string) => {
    await api.put(`/comments/${id}/approve`);
    load();
  };

  const del = async (id: string) => {
    if (confirm('Delete comment? This action cannot be undone.')) {
      await api.delete(`/comments/${id}`);
      load();
    }
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Comments - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Comments</h1>
            <p className="text-muted-foreground mt-1">Moderate user comments on blog posts</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex items-center space-x-4">
          <label className="text-sm font-medium text-muted-foreground">Filter by status:</label>
          <select
            className="px-4 py-2 border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
          >
            <option value="all">All Comments</option>
            <option value="pending">Pending Approval</option>
            <option value="approved">Approved</option>
          </select>
        </div>

        {/* Comments List */}
        <div className="space-y-4">
          {res?.data.map((comment) => (
            <Card key={comment._id} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        <span className="mr-2">👤</span>
                        <span className="font-semibold text-foreground">{comment.authorName}</span>
                      </div>
                      {comment.authorEmail && (
                        <span className="ml-3 text-sm text-muted-foreground">{comment.authorEmail}</span>
                      )}
                      <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium border ${
                        comment.isApproved
                          ? 'border-primary/30 text-primary bg-primary/10'
                          : 'border-border text-foreground bg-muted'
                      }`}>
                        {comment.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    
                    <p className="text-foreground mb-3 whitespace-pre-wrap">{comment.content}</p>
                    
                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      {comment.createdAt && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">📅</span>
                          {new Date(comment.createdAt).toLocaleDateString()} at{' '}
                          {new Date(comment.createdAt).toLocaleTimeString()}
                        </span>
                      )}
                      {comment.postId && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">📝</span>
                          Post ID: {comment.postId}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    {!comment.isApproved && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => approve(comment._id)}
                      >
                        Approve
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => del(comment._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {res?.data.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {status === 'pending' 
                ? 'No pending comments' 
                : status === 'approved' 
                ? 'No approved comments yet' 
                : 'No comments found'}
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-muted-foreground">
            Showing {((res?.pagination.page || 1) - 1) * (res?.pagination.limit || 20) + 1} to{' '}
            {Math.min((res?.pagination.page || 1) * (res?.pagination.limit || 20), res?.pagination.total || 0)} of{' '}
            {res?.pagination.total || 0} comments
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="px-3 py-2 text-sm text-muted-foreground">
              Page {res?.pagination.page || page} of {res?.pagination.pages || 1}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((p) => (res?.pagination.pages && p < res.pagination.pages ? p + 1 : p))}
              disabled={page >= (res?.pagination.pages || 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
