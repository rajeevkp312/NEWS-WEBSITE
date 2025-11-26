import { useEffect, useState } from 'react';
import api from '@/services/api';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Feedback {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  createdAt?: string;
  updatedAt?: string;
}

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function AdminFeedback() {
  const [res, setRes] = useState<Paginated<Feedback> | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');

  const load = () => {
    const params = new URLSearchParams({ page: page.toString(), limit: '10' });
    if (statusFilter) params.append('status', statusFilter);
    
    api.get<Paginated<Feedback>>(`/feedback/admin?${params.toString()}`).then((r) => setRes(r.data));
  };

  useEffect(() => {
    load();
  }, [page, statusFilter]);

  const updateStatus = async (id: string, status: string) => {
    await api.put(`/feedback/${id}`, { status });
    load();
  };

  const deleteFeedback = async (id: string) => {
    if (confirm('Delete feedback? This action cannot be undone.')) {
      await api.delete(`/feedback/${id}`);
      load();
    }
  };

  

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Feedback - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Feedback</h1>
            <p className="text-muted-foreground mt-1">Review and respond to user feedback</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex space-x-4">
          <select
            className="px-4 py-2 border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {res?.data.map((feedback) => (
            <Card key={feedback._id} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <h3 className="text-lg font-semibold text-foreground">{feedback.subject}</h3>
                      <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium border ${
                        feedback.status === 'Open' ? 'border-primary/30 text-primary bg-primary/10' :
                        feedback.status === 'In Progress' ? 'border-ring/30 text-foreground bg-muted' :
                        feedback.status === 'Resolved' ? 'border-primary/30 text-primary bg-primary/10' :
                        'border-border text-foreground bg-muted'
                      }`}>
                        {feedback.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground mb-3 space-x-4">
                      <span className="inline-flex items-center">
                        <span className="mr-1">👤</span>
                        {feedback.name}
                      </span>
                      <span className="inline-flex items-center">
                        <span className="mr-1">✉️</span>
                        {feedback.email}
                      </span>
                      {feedback.createdAt && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">📅</span>
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-foreground whitespace-pre-wrap">{feedback.message}</p>
                  </div>
                  
                  <div className="flex flex-col space-y-2 ml-4">
                    <select
                      className="px-3 py-1 text-sm border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      value={feedback.status}
                      onChange={(e) => updateStatus(feedback._id, e.target.value)}
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteFeedback(feedback._id)}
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
            <p className="text-muted-foreground text-lg">No feedback found</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-muted-foreground">
            Showing {((res?.pagination.page || 1) - 1) * (res?.pagination.limit || 10) + 1} to{' '}
            {Math.min((res?.pagination.page || 1) * (res?.pagination.limit || 10), res?.pagination.total || 0)} of{' '}
            {res?.pagination.total || 0} feedback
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
