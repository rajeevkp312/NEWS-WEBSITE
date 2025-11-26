import ReactPlayer from 'react-player';

export default function VideoPlayer({ videoId }: { videoId: string }) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  return (
    <div className="aspect-video">
      <ReactPlayer url={url} width="100%" height="100%" controls />
    </div>
  );
}
