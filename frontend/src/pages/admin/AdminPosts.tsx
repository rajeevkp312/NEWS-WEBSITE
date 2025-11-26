import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import type { BlogPost } from '@/types';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function AdminPosts() {
  const [res, setRes] = useState<Paginated<BlogPost> | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const load = () => {
    const params = new URLSearchParams({ page: page.toString(), limit: '10' });
    if (search) params.append('search', search);
    
    api.get<Paginated<BlogPost>>(`/posts/admin?${params.toString()}`).then((r) => setRes(r.data));
  };

  useEffect(() => {
    load();
  }, [page, search]);

  const del = async (id: string) => {
    if (confirm('Delete post? This action cannot be undone.')) {
      await api.delete(`/posts/${id}`);
      load();
    }
  };

  const publish = async (id: string) => {
    await api.put(`/posts/${id}`, { status: 'Published' });
    load();
  };

  const unpublish = async (id: string) => {
    await api.put(`/posts/${id}`, { status: 'Draft' });
    load();
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Posts - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Posts</h1>
            <p className="text-muted-foreground mt-1">Create and manage blog posts</p>
          </div>
          <Button asChild>
            <Link to="/admin/posts/new">
              <span className="mr-2">📝</span>
              New Post
            </Link>
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search posts by title..."
            className="w-full max-w-md px-4 py-2 border border-border bg-background text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {res?.data.map((post) => (
            <Card key={post._id} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{post.title}</h3>
                      <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium border ${
                        post.status === 'Published' 
                          ? 'border-primary/30 text-primary bg-primary/10' 
                          : 'border-border text-foreground bg-muted'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                    {(post as any).excerpt && (
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{(post as any).excerpt}</p>
                    )}
                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      {post.category && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">📁</span>
                          {typeof post.category === 'string' ? post.category : post.category.name}
                        </span>
                      )}
                      {post.author && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">✍️</span>
                          {typeof post.author === 'string' ? post.author : post.author.name}
                        </span>
                      )}
                      {post.createdAt && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">📅</span>
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                      )}
                      {(post as any).views !== undefined && (
                        <span className="inline-flex items-center">
                          <span className="mr-1">👁️</span>
                          {(post as any).views} views
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    {post.status !== 'Published' ? (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => publish(post._id)}
                      >
                        Publish
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => unpublish(post._id)}
                      >
                        Unpublish
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link to={`/admin/posts/edit/${post._id}`}>Edit</Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => del(post._id)}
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
            <p className="text-muted-foreground text-lg">No posts found</p>
            <Button asChild className="mt-4">
              <Link to="/admin/posts/new">Create your first post</Link>
            </Button>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-muted-foreground">
            Showing {((res?.pagination.page || 1) - 1) * (res?.pagination.limit || 10) + 1} to{' '}
            {Math.min((res?.pagination.page || 1) * (res?.pagination.limit || 10), res?.pagination.total || 0)} of{' '}
            {res?.pagination.total || 0} posts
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
