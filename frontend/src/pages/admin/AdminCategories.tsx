import { useEffect, useState } from 'react';
import api from '@/services/api';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Category = { _id: string; name: string; slug: string };

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const load = () => api.get<Category[]>('/categories').then((r) => setCategories(r.data));

  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/categories', { name });
      setName('');
      load();
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id: string) => {
    if (confirm('Delete category? This action cannot be undone.')) {
      try {
        await api.delete(`/categories/${id}`);
        load();
      } catch (error) {
        console.error('Failed to delete category:', error);
        alert('Failed to delete category. It may be in use by posts.');
      }
    }
  };

  const startEdit = (category: Category) => {
    setEditingId(category._id);
    setEditName(category.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const saveEdit = async (id: string) => {
    try {
      await api.put(`/categories/${id}`, { name: editName });
      setEditingId(null);
      setEditName('');
      load();
    } catch (error) {
      console.error('Failed to update category:', error);
      alert('Failed to update category.');
    }
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Categories - Admin</title>
      </Helmet>
      <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Manage Categories</h1>
            <p className="text-muted-foreground mt-1">Organize your blog posts with categories</p>
          </div>

          {/* Add Category Form */}
          <Card className="mb-8 border-border bg-card">
            <CardHeader>
              <CardTitle>Add New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={create} className="flex gap-3">
                <input
                  className="flex-1 px-4 py-2 border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Enter category name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Button type="submit" disabled={loading}>
                  {loading ? 'Adding...' : '+ Add Category'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Categories List */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>All Categories ({categories.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {categories.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-lg mb-2">No categories yet</p>
                  <p className="text-sm">Create your first category above</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div
                      key={category._id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted transition-colors"
                    >
                      {editingId === category._id ? (
                        <div className="flex-1 flex items-center gap-3">
                          <input
                            type="text"
                            className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                          />
                          <Button
                            size="sm"
                            onClick={() => saveEdit(category._id)}
                          >
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="flex-1">
                            <div className="flex items-center">
                              <span className="mr-2">📁</span>
                              <span className="font-medium text-foreground">{category.name}</span>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Slug: <span className="font-mono">/{category.slug}</span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => startEdit(category)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteCategory(category._id)}
                            >
                              Delete
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
    </AdminLayout>
  );
}
