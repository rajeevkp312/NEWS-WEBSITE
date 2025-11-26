import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '@/services/api';
import type { Video } from '@/types';
import VideoCard from '@/Components/VideoCard';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';

type Paginated<T> = { data: T[]; pagination: { page: number; limit: number; total: number; pages: number } };

export default function Videos() {
  const [sp] = useSearchParams();
  const page = parseInt(sp.get('page') || '1', 10);
  const [res, setRes] = useState<Paginated<Video> | null>(null);

  useEffect(() => {
    api.get<Paginated<Video>>(`/videos?page=${page}&limit=12`).then((r) => setRes(r.data));
  }, [page]);

  return (
    <Layout>
      <Helmet>
        <title>Videos</title>
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">All Videos</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {res?.data.map((v) => (
          <VideoCard key={v._id} video={v} />
        ))}
      </div>
      <div className="flex gap-2 mt-4 items-center">
        <Link to={`/videos?page=${Math.max(1, page - 1)}`} className="px-3 py-1 border rounded">
          Prev
        </Link>
        <span>
          Page {res?.pagination.page ?? page} / {res?.pagination.pages ?? '?'}
        </span>
        <Link
          to={`/videos?page=${res?.pagination.pages && page < res.pagination.pages ? page + 1 : page}`}
          className="px-3 py-1 border rounded"
        >
          Next
        </Link>
      </div>
    </Layout>
  );
}
