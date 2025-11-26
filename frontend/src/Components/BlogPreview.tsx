import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { BlogPost } from '@/types';
import BlogPostCard from '@/Components/BlogPostCard';
import { Badge } from '@/components/ui/badge';

export default function BlogPreview() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    api
      .get<{ data: BlogPost[] }>(`/posts?limit=4&page=1`)
      .then((r: { data: { data: BlogPost[] } }) => setPosts(r.data.data));
  }, []);

  return (
    <section className="py-14 relative bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-8">
          <Badge variant="outline" className="text-sm px-4 py-1 rounded-full border-blue-300 text-blue-600 bg-blue-50/60">
            Latest Articles
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold">From the Blog</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((p) => (
            <BlogPostCard key={p._id} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
