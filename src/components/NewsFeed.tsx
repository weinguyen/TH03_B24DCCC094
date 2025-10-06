import { useState, useEffect } from 'react';
import axios from 'axios';

interface Article {
  id: number;
  title: string;
  url: string;
  summary: string;
  publishedAt: string;
}

const NewsFeed = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
        setArticles(response.data.results);
      } catch (error) {
        alert('Không thể tải tin tức');
      }
      setLoading(false);
    };
    fetchNews();
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>Đang tải...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Xem tin tức</h2>
      <div style={{ display: 'grid', gap: '15px' }}>
        {articles.map(article => (
          <div key={article.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <p style={{ fontSize: '12px', color: '#666' }}>
              {new Date(article.publishedAt).toLocaleDateString('vi-VN')}
            </p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" style={{ color: '#0066cc' }}>
              Đọc thêm
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
