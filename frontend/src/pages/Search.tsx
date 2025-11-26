import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '@/services/api';
import type { BlogPost, Video } from '@/types';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import VideoCard from '@/Components/VideoCard';
import BlogPostCard from '@/Components/BlogPostCard';

export default function Search() {
  const [sp] = useSearchParams();
  const q = sp.get('q') || '';
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    if (!q.trim()) {
      setPosts([]);
      setVideos([]);
      return;
    }
    api
      .get<{ posts: BlogPost[]; videos: Video[] }>(`/search?q=${encodeURIComponent(q)}`)
      .then((r: { data: { posts: BlogPost[]; videos: Video[] } }) => {
        setPosts(r.data.posts);
        setVideos(r.data.videos);
      });
  }, [q]);

  return (
    <Layout>
      <Helmet>
        <title>Search: {q}</title>
      </Helmet>
      <div className="p-4 space-y-8">
        <h1 className="text-2xl font-bold">Search results for "{q}"</h1>

        <section>
          <h2 className="text-xl font-semibold mb-3">Videos</h2>
          {videos.length === 0 && <p>No videos found.</p>}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {videos.map((v) => (
              <VideoCard key={v._id} video={v} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Blog Posts</h2>
          {posts.length === 0 && <p>No posts found.</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {posts.map((p) => (
              <BlogPostCard key={p._id} post={p} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
