import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/services/api';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Bug, Lightbulb, AlertCircle, MessageCircle } from 'lucide-react';

export default function SendFeedback() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState('General');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const feedbackTypes = [
    { value: 'General', label: 'General Feedback', icon: MessageCircle, color: 'blue' },
    { value: 'Bug Report', label: 'Bug Report', icon: Bug, color: 'red' },
    { value: 'Feature Request', label: 'Feature Request', icon: Lightbulb, color: 'yellow' },
    { value: 'Complaint', label: 'Complaint', icon: AlertCircle, color: 'orange' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    setLoading(true);
    try {
      await api.post('/feedback', {
        subject,
        message,
        type
      });

      navigate('/feedback/my', { state: { message: 'Feedback submitted successfully! We will review it soon.' } });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Send Feedback - News Portal</title>
      </Helmet>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Send Feedback</h1>
          <p className="text-muted-foreground mt-2">Help us improve by sharing your thoughts</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Feedback Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Feedback Type */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Feedback Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {feedbackTypes.map((feedbackType) => {
                    const Icon = feedbackType.icon;
                    const isSelected = type === feedbackType.value;
                    return (
                      <button
                        key={feedbackType.value}
                        type="button"
                        onClick={() => setType(feedbackType.value)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-accent bg-accent/10'
                            : 'border-border hover:border-accent/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-5 h-5 ${
                            isSelected ? 'text-accent' : 'text-foreground/60'
                          }`} />
                          <span className={`font-medium ${
                            isSelected ? 'text-foreground' : 'text-foreground/70'
                          }`}>
                            {feedbackType.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl focus:ring-2 focus:ring-accent focus:border-accent bg-background text-foreground placeholder-muted-foreground transition-colors"
                  placeholder="Brief summary of your feedback"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl focus:ring-2 focus:ring-accent focus:border-accent bg-background text-foreground placeholder-muted-foreground resize-none transition-colors"
                  placeholder="Provide detailed information about your feedback..."
                />
                <p className="mt-1 text-sm text-muted-foreground">
                  {message.length} characters
                </p>
              </div>

              {/* Info Box */}
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                <div className="flex gap-3">
                  <MessageSquare className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-foreground">
                    <p className="font-medium mb-1">Your feedback matters!</p>
                    <p className="text-muted-foreground">
                      We carefully review all feedback and use it to improve our platform. You'll receive updates on the status of your feedback.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    'Send Feedback'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                  className="px-6 border-border text-foreground hover:bg-muted"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
