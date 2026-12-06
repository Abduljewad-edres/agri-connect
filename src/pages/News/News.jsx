import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './News.css';

export default function News() {
  const { news } = useApp();
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Agricultural News</h1>
          <p>Stay updated with the latest news, market prices, and government programs</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>News</span></div>
        </div>
      </div>

      <div className="container section-sm">
        <div className="news-grid">
          {news.map((item, i) => (
            <Link key={item.id} to={`/news/${item.id}`} className={`news-card card${i === 0 ? ' news-featured' : ''}`}>
              <div className="news-img">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="news-cat-badge">{item.category}</span>
              </div>
              <div className="card-body">
                <h3 className="news-title">{item.title}</h3>
                <p className="text-muted text-sm news-excerpt">{item.excerpt}</p>
                <div className="news-footer">
                  <span className="text-sm text-muted flex gap-1">
                    <Calendar size={13} />
                    {new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="text-sm text-primary font-bold">Read More</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
