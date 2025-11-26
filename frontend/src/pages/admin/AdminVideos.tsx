import { useEffect, useState } from 'react';
import api from '@/services/api';
import AdminLayout from '@/Components/admin/AdminLayout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FeaturedVideo {
  _id: string;
  videoId: string;
  title: string;
  description?: string;
  slot: number;
  isActive: boolean;
  createdAt?: string;
}

export default function AdminVideos() {
  const [videos, setVideos] = useState<FeaturedVideo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingVideo, setEditingVideo] = useState<FeaturedVideo | null>(null);
  const [formData, setFormData] = useState({
    videoId: '',
    title: '',
    description: '',
    slot: 1,
  });

  const load = () => {
    api.get<FeaturedVideo[]>('/videos/featured').then((r) => setVideos(r.data));
  };

  useEffect(() => {
    load();
  }, []);

  const normalizeVideoId = (input: string) => {
    const trimmed = input.trim();
    if (!trimmed) return trimmed;

    // If it's already a plain ID (no protocol or slashes), return as is
    if (!trimmed.includes('http')) {
      return trimmed;
    }

    try {
      const url = new URL(trimmed);
      // Standard watch URL: https://www.youtube.com/watch?v=VIDEO_ID
      const vParam = url.searchParams.get('v');
      if (vParam) return vParam;

      // Shorts: https://www.youtube.com/shorts/VIDEO_ID
      if (url.pathname.startsWith('/shorts/')) {
        return url.pathname.split('/')[2] || trimmed;
      }

      // youtu.be short links: https://youtu.be/VIDEO_ID
      if (url.hostname.includes('youtu.be')) {
        return url.pathname.replace('/', '') || trimmed;
      }
    } catch {
      // If it's not a valid URL, fall back to original string
    }

    return trimmed;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const payload = {
        ...formData,
        videoId: normalizeVideoId(formData.videoId),
      };

      if (editingVideo) {
        await api.put(`/videos/featured/${editingVideo._id}`, payload);
      } else {
        await api.post('/videos/featured', payload);
      }

      setShowForm(false);
      setEditingVideo(null);
      setFormData({ videoId: '', title: '', description: '', slot: 1 });
      load();
    } catch (error: any) {
      console.error('Failed to save video:', error);
      const msg = error?.response?.data?.message || 'Failed to save video';
      alert(msg);
    }
  };

  const editVideo = (video: FeaturedVideo) => {
    setEditingVideo(video);
    setFormData({
      videoId: video.videoId,
      title: video.title,
      description: video.description || '',
      slot: video.slot,
    });
    setShowForm(true);
  };

  const deleteVideo = async (id: string) => {
    if (confirm('Delete featured video?')) {
      try {
        await api.delete(`/videos/featured/${id}`);
        load();
      } catch (error: any) {
        console.error('Failed to delete video:', error);
        alert(error?.response?.data?.message || 'Failed to delete video');
      }
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await api.put(`/videos/featured/${id}`, { isActive: !isActive });
      load();
    } catch (error: any) {
      console.error('Failed to update video:', error);
      alert(error?.response?.data?.message || 'Failed to update video');
    }
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage Featured Videos - Admin</title>
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Featured Videos</h1>
            <p className="text-muted-foreground mt-1">Manage featured videos on homepage (4 slots available)</p>
          </div>
          <Button onClick={() => setShowForm(true)} disabled={videos.length >= 4 && !editingVideo}>
            Add Featured Video
          </Button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white border border-border rounded-lg p-6 w-full max-w-md text-gray-900">
              <h2 className="text-xl font-bold mb-4 text-foreground">
                {editingVideo ? 'Edit Featured Video' : 'Add Featured Video'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    YouTube Video ID *
                  </label>
                  <input
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="e.g., dQw4w9WgXcQ"
                    value={formData.videoId}
                    onChange={(e) => setFormData({ ...formData, videoId: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    From URL: youtube.com/watch?v=<strong>VIDEO_ID</strong>
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    Title *
                  </label>
                  <input
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Video title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    rows={3}
                    placeholder="Brief description..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    Slot (1-4) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="4"
                    className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.slot}
                    onChange={(e) => setFormData({ ...formData, slot: parseInt(e.target.value) })}
                    required
                  />
                </div>
                <div className="flex space-x-2">
                  <Button type="submit">
                    {editingVideo ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingVideo(null);
                      setFormData({ videoId: '', title: '', description: '', slot: 1 });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <Card key={video._id} className="border-border bg-card">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{video.title}</CardTitle>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                    video.isActive ? 'border-primary/30 text-primary bg-primary/10' : 'border-border text-foreground bg-muted'
                  }`}>
                    Slot {video.slot}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {video.description && (
                  <p className="text-sm text-muted-foreground">{video.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    video.isActive ? 'border-primary/30 text-primary bg-primary/10' : 'border-border text-foreground bg-muted'
                  }`}>
                    {video.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleActive(video._id, video.isActive)}
                    >
                      {video.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => editVideo(video)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteVideo(video._id)}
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
        {videos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-2">No featured videos yet</p>
            <p className="text-sm text-muted-foreground mb-4">Add up to 4 featured videos to display on homepage</p>
            <Button onClick={() => setShowForm(true)}>
              Add Your First Video
            </Button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
