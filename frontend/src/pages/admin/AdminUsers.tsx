
import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { User } from '@/types';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function AdminUsers() {
  const [res, setRes] = useState<Paginated<User> | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const load = () => {
    const params = new URLSearchParams({ page: page.toString(), limit: '10' });
    if (search) params.append('search', search);
    
    api.get<Paginated<User>>(`/users?${params.toString()}`).then((r) => setRes(r.data));
  };

  useEffect(() => {
    load();
  }, [page, search]);

  const deleteUser = async (id: string) => {
    if (confirm('Delete user? This action cannot be undone.')) {
      await api.delete(`/users/${id}`);
      load();
    }
  };

  const toggleRole = async (id: string, currentRole: string) => {
    const newRole = currentRole === 'Admin' ? 'User' : 'Admin';
    if (confirm(`Change user role to ${newRole}?`)) {
      await api.put(`/users/${id}`, { role: newRole });
      load();
    }
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Users - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-serif font-semibold tracking-wide text-foreground">MANAGE USERS</h1>
            <p className="text-muted-foreground text-sm tracking-wide mt-2 font-light">Curate your exclusive membership</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="SEARCH BY NAME OR EMAIL"
            className="w-full max-w-md px-5 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all text-sm tracking-wide font-light rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Users Table */}
        <div className="bg-card border border-border shadow hover:shadow-lg transition-all overflow-hidden rounded-lg">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-[0.15em]">
                  Member
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-[0.15em]">
                  Status
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-[0.15em]">
                  Joined
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-[0.15em]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border">
              {res?.data.map((user) => (
                <tr key={user._id} className="hover:bg-muted transition-all">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium tracking-wide text-foreground">{user.name}</div>
                      <div className="text-xs text-muted-foreground font-light tracking-wide mt-1">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1.5 text-xs font-medium tracking-wider border rounded ${
                      user.role === 'Admin' 
                        ? 'border-primary/30 text-primary bg-primary/10' 
                        : 'border-border text-foreground bg-muted'
                    }`}>
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm text-muted-foreground font-light tracking-wide">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm font-medium space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleRole(user._id, user.role)}
                      className="text-xs tracking-wider"
                    >
                      {user.role === 'Admin' ? 'REVOKE' : 'ELEVATE'}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteUser(user._id)}
                      className="text-xs tracking-wider"
                    >
                      REMOVE
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-xs text-muted-foreground tracking-wide font-light">
            SHOWING {((res?.pagination.page || 1) - 1) * (res?.pagination.limit || 10) + 1} TO{' '}
            {Math.min((res?.pagination.page || 1) * (res?.pagination.limit || 10), res?.pagination.total || 0)} OF{' '}
            {res?.pagination.total || 0} MEMBERS
          </div>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="text-xs tracking-wider"
            >
              PREVIOUS
            </Button>
            <span className="px-4 py-2 text-xs tracking-wider text-muted-foreground">
              PAGE {res?.pagination.page || page} OF {res?.pagination.pages || 1}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((p) => (res?.pagination.pages && p < res.pagination.pages ? p + 1 : p))}
              disabled={page >= (res?.pagination.pages || 1)}
              className="text-xs tracking-wider"
            >
              NEXT
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
