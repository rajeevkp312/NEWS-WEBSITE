import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Review, Feedback, BlogPost } from '@/types';

type DashboardStats = {
  reviews: number;
  feedback: number;
  posts: number;
};

export default function UserDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({ reviews: 0, feedback: 0, posts: 0 });
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [recentFeedback, setRecentFeedback] = useState<Feedback[]>([]);
  const [, setRecentPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [reviewsRes, feedbackRes, postsRes] = await Promise.all([
          api.get('/reviews/my?limit=5'),
          api.get('/feedback/my?limit=5'),
          api.get('/posts?limit=5') // User's published posts if any
        ]);

        setRecentReviews(reviewsRes.data.data);
        setRecentFeedback(feedbackRes.data.data);
        setRecentPosts(postsRes.data.data);

        setStats({
          reviews: reviewsRes.data.pagination.total,
          feedback: feedbackRes.data.pagination.total,
          posts: postsRes.data.pagination.total
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>Dashboard - News Portal</title>
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground mt-2">Here's what's happening with your account</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.reviews}</div>
              <p className="text-xs text-muted-foreground">Reviews written</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.feedback}</div>
              <p className="text-xs text-muted-foreground">Feedback submitted</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Articles Read</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.posts}</div>
              <p className="text-xs text-muted-foreground">Articles available</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Button asChild variant="outline" className="h-auto p-4 hover:bg-accent/10 hover:border-accent active:bg-accent/20 transition-all">
            <Link to="/profile" className="flex flex-col items-center">
              <span className="text-lg mb-1">👤</span>
              <span>My Profile</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4 hover:bg-accent/10 hover:border-accent active:bg-accent/20 transition-all">
            <Link to="/reviews/new" className="flex flex-col items-center">
              <span className="text-lg mb-1">⭐</span>
              <span>Write Review</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4 hover:bg-accent/10 hover:border-accent active:bg-accent/20 transition-all">
            <Link to="/feedback/new" className="flex flex-col items-center">
              <span className="text-lg mb-1">💬</span>
              <span>Send Feedback</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto p-4 hover:bg-accent/10 hover:border-accent active:bg-accent/20 transition-all">
            <Link to="/blog" className="flex flex-col items-center">
              <span className="text-lg mb-1">📰</span>
              <span>Read Articles</span>
            </Link>
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Recent Reviews
                <Link to="/reviews/my" className="text-sm text-blue-600 hover:underline">
                  View all
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentReviews.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">No reviews yet</p>
              ) : (
                <div className="space-y-3">
                  {recentReviews.map((review) => (
                    <div key={review._id} className="border-b border-gray-200 dark:border-gray-700 pb-3 last:border-b-0">
                      <h4 className="font-medium text-gray-900 dark:text-white">{review.title}</h4>
                      <div className="flex items-center mt-1">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                          {review.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Recent Feedback
                <Link to="/feedback/my" className="text-sm text-blue-600 hover:underline">
                  View all
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentFeedback.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">No feedback yet</p>
              ) : (
                <div className="space-y-3">
                  {recentFeedback.map((feedback) => (
                    <div key={feedback._id} className="border-b border-gray-200 dark:border-gray-700 pb-3 last:border-b-0">
                      <h4 className="font-medium text-gray-900 dark:text-white">{feedback.subject}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">{feedback.type}</span>
                        <span className={`text-sm px-2 py-1 rounded ${
                          feedback.status === 'Resolved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          feedback.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                          'bg-blue-50 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        }`}>
                          {feedback.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
