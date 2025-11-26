import { useEffect, useState } from 'react';
import api from '@/services/api';
import type { NewsTicker } from '@/types';

const NewsTickerComponent = () => {
  const [newsItems, setNewsItems] = useState<NewsTicker[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data } = await api.get<NewsTicker[]>('/newsticker');
        setNewsItems(data);
      } catch (error) {
        console.error('Failed to fetch news ticker:', error);
      }
    };

    fetchNews();
  }, []);

  useEffect(() => {
    if (newsItems.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [newsItems.length]);

  if (newsItems.length === 0) return null;

  return (
    <div className="bg-red-600 text-white py-1.5 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          <div className="bg-white text-red-600 px-2 py-0.5 rounded font-bold text-xs mr-3 flex-shrink-0">
            BREAKING
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="whitespace-nowrap animate-marquee text-sm">
              {newsItems[currentIndex]?.text}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsTickerComponent;
