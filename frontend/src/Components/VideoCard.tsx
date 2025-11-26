import { Link } from 'react-router-dom';
import type { Video } from '@/types';

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link to={`/videos/${video.videoId}`} className="block border rounded p-2 hover:shadow">
      {video.thumbnailUrl && (
        <img src={video.thumbnailUrl} alt={video.title} className="w-full h-auto" />
      )}
      <div className="mt-2">
        <h3 className="font-semibold line-clamp-2">{video.title}</h3>
        {video.publishedAt && (
          <p className="text-sm text-gray-500">{new Date(video.publishedAt).toLocaleDateString()}</p>
        )}
      </div>
    </Link>
  );
}
