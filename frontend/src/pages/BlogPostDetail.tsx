import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '@/services/api';
import type { BlogPost } from '@/types';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import CommentList from '@/Components/CommentList';
import CommentForm from '@/Components/CommentForm';

export default function BlogPostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (slug) api.get<BlogPost>(`/posts/${slug}`).then((r) => setPost(r.data));
  }, [slug]);

  if (!post)
    return (
      <Layout>
        <p>Loading...</p>
      </Layout>
    );

  return (
    <Layout>
      <Helmet>
        <title>{post.title}</title>
      </Helmet>
      <article className="prose max-w-none">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        {post.featuredImage && <img src={post.featuredImage} alt={post.title} className="my-4" />}
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Comments</h2>
        <CommentList postId={post._id} refreshKey={refreshKey} />
        <div className="mt-4">
          <CommentForm postId={post._id} onSubmitted={() => setRefreshKey((k) => k + 1)} />
        </div>
      </section>
    </Layout>
  );
}
