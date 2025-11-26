import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Youtube, ExternalLink, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/services/api";
import type { Video } from "@/types";

type Paginated<T> = { data: T[] };

const YouTubeVideoSection = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFeatured, setUsingFeatured] = useState(false);
  const channelUrl = "https://www.youtube.com/channel/UCZ_Wfw3Tgl0kX9IfF83mWsg";

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        // 1) Try admin-managed featured videos (public)
        const featured = await api.get<Array<{ _id: string; videoId: string; title: string; description?: string }>>("/videos/featured/public");
        if (featured.data && featured.data.length > 0) {
          const mapped: Video[] = featured.data.map((fv) => ({
            _id: fv._id,
            videoId: fv.videoId,
            title: fv.title,
            description: fv.description,
            thumbnailUrl: `https://img.youtube.com/vi/${fv.videoId}/hqdefault.jpg`,
            publishedAt: new Date().toISOString(),
          }));
          setVideos(mapped);
          setUsingFeatured(true);
          return;
        }

        // 2) Fallback to latest synced videos from backend
        const response = await api.get<Paginated<Video>>("/videos", { params: { page: 1, limit: 4 } });
        if (response.data.data && response.data.data.length > 0) {
          setVideos(response.data.data);
          setUsingFeatured(false);
        } else {
          setFallbackVideos();
          setUsingFeatured(false);
        }
      } catch (error) {
        console.error("Failed to fetch videos:", error);
        // Always set fallback data if API fails
        setFallbackVideos();
        setUsingFeatured(false);
      } finally {
        setLoading(false);
      }
    };

    const setFallbackVideos = () => {
      setVideos([
        {
          _id: "1",
          videoId: "jNQXAC9IVRw",
          title: "Breaking News: Latest Updates from Our Channel",
          description: "Stay updated with our latest news coverage and breaking stories",
          thumbnailUrl: "https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
          publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          channelTitle: "NewsChannel"
        },
        {
          _id: "2", 
          videoId: "M7lc1UVf-VE",
          title: "In-Depth Analysis: Current Affairs Discussion",
          description: "Comprehensive analysis of current events and their impact",
          thumbnailUrl: "https://img.youtube.com/vi/M7lc1UVf-VE/maxresdefault.jpg",
          publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          channelTitle: "NewsChannel"
        },
        {
          _id: "3",
          videoId: "y6120QOlsfU", 
          title: "Weekly News Roundup: Top Stories",
          description: "Top stories from this week covering politics, economy, and society",
          thumbnailUrl: "https://img.youtube.com/vi/y6120QOlsfU/maxresdefault.jpg",
          publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          channelTitle: "NewsChannel"
        },
        {
          _id: "4",
          videoId: "kJQP7kiw5Fk",
          title: "Special Investigation: Exclusive Report", 
          description: "Exclusive investigative journalism uncovering important stories",
          thumbnailUrl: "https://img.youtube.com/vi/kJQP7kiw5Fk/maxresdefault.jpg",
          publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          channelTitle: "NewsChannel"
        }
      ]);
    };

    fetchVideos();
  }, []);
  
  const handleVideoClick = (videoId: string) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  const handleChannelClick = () => {
    window.open(channelUrl, '_blank');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} week${Math.ceil(diffDays / 7) > 1 ? 's' : ''} ago`;
    return `${Math.ceil(diffDays / 30)} month${Math.ceil(diffDays / 30) > 1 ? 's' : ''} ago`;
  };

  return (
    <section id="youtube-videos" className="py-14 relative overflow-hidden bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50">
      {/* Decorative bluish curves */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-blue-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 w-[600px] h-[600px] rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-10">
          <Badge variant="outline" className="text-sm px-4 py-1 rounded-full border-blue-300 text-blue-600 bg-blue-50/60">
            <Youtube className="w-4 h-4 mr-2 text-blue-600" />
            Latest Videos
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold">Watch Our Latest Content</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Stay updated with our latest video content covering breaking news, analysis, and exclusive reports
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading latest videos...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
            {videos.map((video) => (
              <Card 
                key={video._id} 
                className="group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 bg-white/90 border border-blue-200/40 shadow-lg shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-400/50 hover:scale-[1.01]"
                onClick={() => handleVideoClick(video.videoId)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="aspect-video relative overflow-hidden bg-black/5">
                      <img 
                        src={video.thumbnailUrl || `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`} 
                        alt={video.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="h-5 w-5 text-white fill-current ml-1" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 space-y-3">
                      <h3 className="font-bold text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                        {video.title}
                      </h3>
                      {video.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{video.description}</p>
                      )}
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          {usingFeatured ? (
                            <span className="px-2 py-0.5 rounded-full border border-blue-300 text-blue-700 bg-blue-50">Featured</span>
                          ) : (
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {formatDate(video.publishedAt || new Date().toISOString())}
                            </div>
                          )}
                        </div>
                      </div>

                      <Button 
                        variant="ghost" 
                        className="w-full hover:bg-red-600 hover:text-white transition-all"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVideoClick(video.videoId);
                        }}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Watch on YouTube
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center space-y-4">
          <Button 
            className="text-sm px-6 py-2 text-white bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:opacity-90"
            onClick={handleChannelClick}
          >
            <Youtube className="w-4 h-4 mr-2" />
            Visit Our YouTube Channel
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
          <p className="text-muted-foreground text-sm">
            Subscribe for daily news updates and never miss our latest content
          </p>
        </div>
      </div>
    </section>
  );
};

export default YouTubeVideoSection;
