import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { Review } from '@/types';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function AdminReviews() {
  const [res, setRes] = useState<Paginated<Review> | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');

  const load = () => {
    const params = new URLSearchParams({ page: page.toString(), limit: '10' });
    if (statusFilter) params.append('status', statusFilter);
    
    api.get<Paginated<Review>>(`/reviews/admin?${params.toString()}`).then((r) => setRes(r.data));
  };

  useEffect(() => {
    load();
  }, [page, statusFilter]);

  const approveReview = async (id: string) => {
    await api.put(`/reviews/${id}/approve`);
    load();
  };

  const rejectReview = async (id: string) => {
    await api.put(`/reviews/${id}/reject`);
    load();
  };

  const deleteReview = async (id: string) => {
    if (confirm('Delete review? This action cannot be undone.')) {
      await api.delete(`/reviews/${id}`);
      load();
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'text-accent' : 'text-muted-foreground'}>
        ★
      </span>
    ));
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Reviews - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-foreground">Manage Reviews</h1>
        </div>

        {/* Filters */}
        <div className="mb-6 flex space-x-4">
          <select
            className="px-4 py-2 border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {res?.data.map((review) => (
            <div key={review._id} className="bg-card border border-border rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{review.title}</h3>
                  <div className="flex items-center mt-1">
                    <div className="flex mr-2">{renderStars(review.rating)}</div>
                    <span className="text-sm text-muted-foreground">
                      by {typeof review.author === 'string' ? review.author : review.author?.name}
                    </span>
                  </div>
                  {review.category && (
                    <span className="inline-block text-xs px-2 py-1 rounded mt-2 border border-border bg-muted text-foreground">
                      {review.category}
                    </span>
                  )}
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
                  review.status === 'Approved' ? 'border-primary/30 text-primary bg-primary/10' :
                  review.status === 'Rejected' ? 'border-destructive/30 text-destructive bg-destructive/10' :
                  'border-border text-foreground bg-muted'
                }`}>
                  {review.status}
                </span>
              </div>

              <p className="text-foreground mb-4">{review.content}</p>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'N/A'}
                </span>
                <div className="space-x-2">
                  {review.status === 'Pending' && (
                    <>
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => approveReview(review._id)}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => rejectReview(review._id)}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteReview(review._id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-muted-foreground">
            Showing {((res?.pagination.page || 1) - 1) * (res?.pagination.limit || 10) + 1} to{' '}
            {Math.min((res?.pagination.page || 1) * (res?.pagination.limit || 10), res?.pagination.total || 0)} of{' '}
            {res?.pagination.total || 0} reviews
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
