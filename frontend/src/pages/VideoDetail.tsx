import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '@/services/api';
import type { Video } from '@/types';
import Layout from '@/Components/Layout';
import VideoPlayer from '@/Components/VideoPlayer';
import { Helmet } from 'react-helmet-async';

export default function VideoDetail() {
  const { videoId } = useParams<{ videoId: string }>();
  const [video, setVideo] = useState<Video | null>(null);

  useEffect(() => {
    if (videoId) api.get<Video>(`/videos/${videoId}`).then((r) => setVideo(r.data));
  }, [videoId]);

  if (!video) return (
    <Layout>
      <p>Loading...</p>
    </Layout>
  );

  return (
    <Layout>
      <Helmet>
        <title>{video.title}</title>
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">{video.title}</h1>
      <VideoPlayer videoId={video.videoId} />
      <p className="mt-4 whitespace-pre-wrap">{video.description}</p>
    </Layout>
  );
}
