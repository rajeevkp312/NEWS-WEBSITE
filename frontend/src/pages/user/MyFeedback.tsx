import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '@/services/api';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';
import type { Feedback } from '@/types';

export default function MyFeedback() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
      setTimeout(() => setMessage(''), 5000);
    }
    fetchFeedback();
  }, [location]);

  const fetchFeedback = async () => {
    try {
      const response = await api.get('/feedback/my');
      setFeedbackList(response.data.data);
    } catch (error) {
      console.error('Failed to fetch feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      Pending: {
        icon: Clock,
        color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        iconColor: 'text-yellow-600 dark:text-yellow-400'
      },
      'In Progress': {
        icon: MessageSquare,
        color: 'bg-blue-100 text-blue-800',
        iconColor: 'text-blue-600'
      },
      Resolved: {
        icon: CheckCircle,
        color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        iconColor: 'text-green-600 dark:text-green-400'
      },
      Closed: {
        icon: XCircle,
        color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
        iconColor: 'text-gray-600 dark:text-gray-400'
      }
    };
    return configs[status as keyof typeof configs] || configs.Pending;
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      'Bug Report': '🐛',
      'Feature Request': '💡',
      'Complaint': '⚠️',
      'General': '💬'
    };
    return icons[type] || '💬';
  };

  return (
    <Layout>
      <Helmet>
        <title>My Feedback - News Portal</title>
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Feedback</h1>
            <p className="text-muted-foreground mt-2">Track your submitted feedback</p>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link to="/feedback/new" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Send Feedback
            </Link>
          </Button>
        </div>

        {message && (
          <div className="mb-6 bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg">
            {message}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : feedbackList.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't submitted any feedback yet</p>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link to="/feedback/new" className="flex items-center gap-2 mx-auto w-fit">
                  <Plus className="w-4 h-4" />
                  Send Your First Feedback
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {feedbackList.map((feedback) => {
              const statusConfig = getStatusConfig(feedback.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <Card key={feedback._id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{getTypeIcon(feedback.type)}</span>
                          <CardTitle className="text-xl text-gray-900 dark:text-white">
                            {feedback.subject}
                          </CardTitle>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                            {feedback.type}
                          </span>
                          <div className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium ${statusConfig.color}`}>
                            <StatusIcon className={`w-3.5 h-3.5 ${statusConfig.iconColor}`} />
                            {feedback.status}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Message:</h4>
                        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap bg-gray-50 dark:bg-slate-800/50 p-4 rounded-lg">
                          {feedback.message}
                        </p>
                      </div>

                      {feedback.response && (
                        <div className="border-l-4 border-blue-500 pl-4">
                          <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" />
                            Admin Response:
                          </h4>
                          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                            {feedback.response}
                          </p>
                        </div>
                      )}

                      <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                        <span>
                          Submitted on {feedback.createdAt ? new Date(feedback.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'Unknown date'}
                        </span>
                        {feedback.updatedAt && feedback.updatedAt !== feedback.createdAt && (
                          <span>
                            Updated {new Date(feedback.updatedAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
