import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Eye, Youtube } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/services/api";
import type { Video } from "@/types";

type Paginated<T> = { data: T[] };

const VideoSection = () => {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    api
      .get<Paginated<Video>>("/videos", { params: { page: 1, limit: 6 } })
      .then((res: { data: Paginated<Video> }) => setVideos(res.data.data))
      .catch(() => setVideos([]));
  }, []);

  const openVideo = (videoId: string) => {
    if (!videoId) return;
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  };

  return (
    <section id="videos" className="py-14 relative bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-10">
          <Badge variant="outline" className="text-sm px-4 py-1 rounded-full border-blue-300 text-blue-600 bg-blue-50/60">
            <Youtube className="w-4 h-4 mr-2 text-blue-600" />
            Latest Content
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold">Featured Videos</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            In-depth coverage and analysis of the stories that matter most
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card
              key={video._id}
              className="group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 bg-white/90 border border-blue-200/40 shadow-lg shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-400/50 hover:scale-[1.01]"
              onClick={() => openVideo(video.videoId)}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <div className="aspect-video flex items-center justify-center relative overflow-hidden bg-black/5">
                    <img
                      src={video.thumbnailUrl || (video.videoId ? `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg` : "")}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-3 right-3 bg-black/80 text-white text-sm px-3 py-1 rounded-full">
                      <Play className="w-4 h-4 inline mr-1" />
                      Watch
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {/* views unavailable from API cache */}
                          —
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {video.publishedAt ? new Date(video.publishedAt).toLocaleDateString() : ''}
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      className="w-full hover:bg-red-600 hover:text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        openVideo(video.videoId);
                      }}
                    >
                      Watch on YouTube
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VideoSection;