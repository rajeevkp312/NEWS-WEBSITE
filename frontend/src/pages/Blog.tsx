import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '@/services/api';
import type { BlogPost } from '@/types';
import BlogPostCard from '@/Components/BlogPostCard';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function Blog() {
  const [sp] = useSearchParams();
  const page = parseInt(sp.get('page') || '1', 10);
  const [res, setRes] = useState<Paginated<BlogPost> | null>(null);

  useEffect(() => {
    api.get<Paginated<BlogPost>>(`/posts?page=${page}&limit=10`).then((r) => setRes(r.data));
  }, [page]);

  return (
    <Layout>
      <Helmet>
        <title>Blog</title>
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {res?.data.map((p) => (
          <BlogPostCard key={p._id} post={p} />
        ))}
      </div>
      <div className="flex gap-2 mt-4 items-center">
        <Link to={`/blog?page=${Math.max(1, page - 1)}`} className="px-3 py-1 border rounded">
          Prev
        </Link>
        <span>
          Page {res?.pagination.page ?? page} / {res?.pagination.pages ?? '?'}
        </span>
        <Link
          to={`/blog?page=${res?.pagination.pages && page < res.pagination.pages ? page + 1 : page}`}
          className="px-3 py-1 border rounded"
        >
          Next
        </Link>
      </div>
    </Layout>
  );
}
