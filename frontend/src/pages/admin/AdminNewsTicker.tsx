import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { NewsTicker } from '@/types';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function AdminNewsTicker() {
  const [res, setRes] = useState<Paginated<NewsTicker> | null>(null);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsTicker | null>(null);
  const [formData, setFormData] = useState({
    text: '',
    priority: 1,
    expiresAt: ''
  });

  const load = () => {
    api.get<Paginated<NewsTicker>>(`/newsticker/admin?page=${page}&limit=10`).then((r) => setRes(r.data));
  };

  useEffect(() => {
    load();
  }, [page]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      ...formData,
      expiresAt: formData.expiresAt || null
    };

    if (editingItem) {
      await api.put(`/newsticker/${editingItem._id}`, data);
    } else {
      await api.post('/newsticker', data);
    }

    setShowForm(false);
    setEditingItem(null);
    setFormData({ text: '', priority: 1, expiresAt: '' });
    load();
  };

  const editItem = (item: NewsTicker) => {
    setEditingItem(item);
    setFormData({
      text: item.text,
      priority: item.priority,
      expiresAt: item.expiresAt ? item.expiresAt.split('T')[0] : ''
    });
    setShowForm(true);
  };

  const deleteItem = async (id: string) => {
    if (confirm('Delete news ticker item?')) {
      await api.delete(`/newsticker/${id}`);
      load();
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    await api.put(`/newsticker/${id}`, { isActive: !isActive });
    load();
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage News Ticker - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-foreground">Manage News Ticker</h1>
          <Button onClick={() => setShowForm(true)}>
            Add News Item
          </Button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4 text-foreground">
                {editingItem ? 'Edit News Item' : 'Add News Item'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    News Text
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    rows={3}
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    Priority (1-10)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    Expires At (Optional)
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                  />
                </div>
                <div className="flex space-x-2">
                  <Button type="submit">
                    {editingItem ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingItem(null);
                      setFormData({ text: '', priority: 1, expiresAt: '' });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* News Items List */}
        <div className="space-y-4">
          {res?.data.map((item) => (
            <div key={item._id} className="bg-card border border-border rounded-lg shadow p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium mr-2 border ${
                      item.isActive ? 'border-primary/30 text-primary bg-primary/10' : 'border-border text-foreground bg-muted'
                    }`}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium border border-border bg-muted text-foreground">
                      Priority: {item.priority}
                    </span>
                  </div>
                  <p className="text-foreground mb-2">{item.text}</p>
                  <div className="text-sm text-muted-foreground">
                    Created: {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
                    {item.expiresAt && (
                      <span className="ml-4">
                        Expires: {new Date(item.expiresAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleActive(item._id, item.isActive)}
                  >
                    {item.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => editItem(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteItem(item._id)}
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
            {res?.pagination.total || 0} items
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
