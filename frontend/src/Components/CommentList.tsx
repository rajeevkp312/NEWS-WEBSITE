import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { Comment } from '@/types';

export default function CommentList({ postId, refreshKey }: { postId: string; refreshKey?: any }) {
  const [items, setItems] = useState<Comment[]>([]);

  useEffect(() => {
    api.get<Comment[]>(`/comments/${postId}`).then((res: { data: Comment[] }) => setItems(res.data));
  }, [postId, refreshKey]);

  return (
    <div className="space-y-4">
      {items.map((c) => (
        <div key={c._id} className="border rounded p-2">
          <p className="font-semibold">{c.authorName}</p>
          <p className="text-sm text-gray-600">{c.createdAt ? new Date(c.createdAt).toLocaleString() : ''}</p>
          <p className="mt-1">{c.content}</p>
        </div>
      ))}
      {items.length === 0 && <p>No comments yet.</p>}
    </div>
  );
}
