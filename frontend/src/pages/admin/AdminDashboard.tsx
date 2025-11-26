import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type AdminStats = {
  users: number;
  posts: number;
  reviews: number;
  feedback: number;
  pendingReviews: number;
  openFeedback: number;
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats>({
    users: 0,
    posts: 0,
    reviews: 0,
    feedback: 0,
    pendingReviews: 0,
    openFeedback: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, postsRes, reviewsRes, feedbackRes, pendingReviewsRes, openFeedbackRes] = await Promise.all([
          api.get('/users?limit=1'),
          api.get('/posts/admin?limit=1'),
          api.get('/reviews/admin?limit=1'),
          api.get('/feedback/admin?limit=1'),
          api.get('/reviews/admin?status=Pending&limit=1'),
          api.get('/feedback/admin?status=Open&limit=1')
        ]);

        setStats({
          users: usersRes.data.pagination.total,
          posts: postsRes.data.pagination.total,
          reviews: reviewsRes.data.pagination.total,
          feedback: feedbackRes.data.pagination.total,
          pendingReviews: pendingReviewsRes.data.pagination.total,
          openFeedback: openFeedbackRes.data.pagination.total
        });
      } catch (error) {
        console.error('Failed to fetch admin stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <AdminLayout>
      <Helmet>
        <title>Admin Dashboard</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back, {user?.name}! Manage your news portal</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.users}</div>
              <p className="text-xs text-muted-foreground">Registered users</p>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.posts}</div>
              <p className="text-xs text-muted-foreground">Blog posts</p>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.reviews}</div>
              <p className="text-xs text-muted-foreground">
                {stats.pendingReviews} pending approval
              </p>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.feedback}</div>
              <p className="text-xs text-muted-foreground">
                {stats.openFeedback} open tickets
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Button asChild className="h-auto p-4">
            <Link to="/admin/posts/new" className="flex flex-col items-center">
              <span className="text-lg mb-1">📝</span>
              <span>New Post</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4">
            <Link to="/admin/users" className="flex flex-col items-center">
              <span className="text-lg mb-1">👥</span>
              <span>Manage Users</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4">
            <Link to="/admin/reviews" className="flex flex-col items-center">
              <span className="text-lg mb-1">⭐</span>
              <span>Reviews</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4">
            <Link to="/admin/newsticker" className="flex flex-col items-center">
              <span className="text-lg mb-1">📢</span>
              <span>News Ticker</span>
            </Link>
          </Button>
        </div>

        {/* Management Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Content Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/admin/posts" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">Blog Posts</span>
                <span className="text-sm text-muted-foreground">{stats.posts} posts</span>
              </Link>
              <Link to="/admin/categories" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">Categories</span>
                <span className="text-sm text-muted-foreground">Manage</span>
              </Link>
              <Link to="/admin/comments" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">Comments</span>
                <span className="text-sm text-muted-foreground">Moderate</span>
              </Link>
              <Link to="/admin/videos" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">Featured Videos</span>
                <span className="text-sm text-muted-foreground">4 slots</span>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/admin/users" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">All Users</span>
                <span className="text-sm text-muted-foreground">{stats.users} users</span>
              </Link>
              <Link to="/admin/reviews" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">User Reviews</span>
                <span className="text-sm text-muted-foreground">{stats.pendingReviews} pending</span>
              </Link>
              <Link to="/admin/feedback" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">User Feedback</span>
                <span className="text-sm text-muted-foreground">{stats.openFeedback} open</span>
              </Link>
              <Link to="/admin/newsticker" className="flex items-center justify-between p-3 border border-border rounded hover:bg-muted">
                <span className="text-foreground">News Ticker</span>
                <span className="text-sm text-muted-foreground">Breaking news</span>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
