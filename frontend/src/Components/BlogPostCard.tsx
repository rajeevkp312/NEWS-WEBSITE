import { Link } from 'react-router-dom';
import type { BlogPost } from '@/types';

export default function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="block rounded-xl overflow-hidden bg-white/90 border border-blue-200/40 shadow-md shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 hover:border-blue-400/50 transition-all duration-300 hover:scale-[1.01]"
    >
      {post.featuredImage && (
        <div className="aspect-video bg-black/5 overflow-hidden">
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-3">
        <h3 className="font-semibold leading-tight line-clamp-2">{post.title}</h3>
        {post.createdAt && (
          <p className="text-xs text-gray-500 mt-1">{new Date(post.createdAt).toLocaleDateString()}</p>
        )}
      </div>
    </Link>
  );
}
