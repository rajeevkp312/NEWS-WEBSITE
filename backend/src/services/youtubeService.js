const axios = require('axios');
const Video = require('../models/Video');

async function fetchLatestVideosFromYouTube(maxResults = 25) {
  const apiKey = process.env.YT_API_KEY;
  const channelId = process.env.YT_CHANNEL_ID || 'UCZ_Wfw3Tgl0kX9IfF83mWsg';
  if (!apiKey) {
    console.warn('YT_API_KEY not set, using fallback data');
    return [];
  }

  const url = 'https://www.googleapis.com/youtube/v3/search';
  const params = {
    key: apiKey,
    channelId,
    part: 'snippet',
    order: 'date',
    type: 'video',
    maxResults,
  };

  const { data } = await axios.get(url, { params });
  const items = data.items || [];
  return items.map((item) => {
    const { videoId } = item.id;
    const { title, description, publishedAt, thumbnails, channelTitle } = item.snippet;
    return {
      videoId,
      title,
      description,
      thumbnailUrl: thumbnails?.high?.url || thumbnails?.medium?.url || thumbnails?.default?.url || '',
      publishedAt: new Date(publishedAt),
      channelTitle,
    };
  });
}

async function syncLatestVideos() {
  const list = await fetchLatestVideosFromYouTube(25);
  let created = 0;
  let skipped = 0;
  for (const v of list) {
    const exists = await Video.findOne({ videoId: v.videoId });
    if (exists) {
      skipped++;
      continue;
    }
    await Video.create(v);
    created++;
  }
  return { created, skipped };
}

module.exports = { fetchLatestVideosFromYouTube, syncLatestVideos };
