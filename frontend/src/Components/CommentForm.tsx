import { useState } from 'react';
import api from '@/services/api';

export default function CommentForm({ postId, onSubmitted }: { postId: string; onSubmitted?: () => void }) {
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/comments/${postId}`, { authorName, authorEmail, content });
      setAuthorName('');
      setAuthorEmail('');
      setContent('');
      onSubmitted?.();
      alert('Comment submitted for approval');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <input
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        placeholder="Your name"
        required
        className="border p-2 w-full"
      />
      <input
        value={authorEmail}
        onChange={(e) => setAuthorEmail(e.target.value)}
        placeholder="Your email (optional)"
        className="border p-2 w-full"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Your comment"
        required
        className="border p-2 w-full"
      />
      <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
        {loading ? 'Sending...' : 'Send Comment'}
      </button>
    </form>
  );
}
