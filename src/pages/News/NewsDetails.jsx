import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './NewsDetails.css';

export default function NewsDetails() {
  const { id } = useParams();
  const { news } = useApp();
  const item = news.find(n => n.id === Number(id));

  if (!item) return (
    <div className="empty-state section">
      <div className="icon">📰</div>
      <h3>News not found</h3>
      <Link to="/news" className="btn btn-primary mt-2">Back to News</Link>
    </div>
  );

  const related = news.filter(n => n.id !== item.id).slice(0, 3);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/news">News</Link> / <span>{item.title}</span>
          </div>
        </div>
      </div>

      <div className="container section-sm news-detail-layout">
        <div>
          <Link to="/news" className="btn btn-ghost btn-sm mb-3"><ArrowLeft size={16} /> Back to News</Link>
          <img src={item.image} alt={item.title} className="news-hero-img" />
          <span className="news-cat-badge" style={{ position: 'static', display: 'inline-block', marginTop: '1rem' }}>{item.category}</span>
          <h1 className="news-detail-title">{item.title}</h1>
          <div className="news-detail-meta">
            <span><Calendar size={14} /> {new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span><BookOpen size={14} /> Source: {item.source}</span>
          </div>
          <p className="news-detail-content">{item.content}</p>
        </div>

        <aside>
          <div className="card card-body">
            <h4>More News</h4>
            {related.map(n => (
              <Link key={n.id} to={`/news/${n.id}`} className="related-article-item">
                <img src={n.image} alt={n.title} />
                <div>
                  <p className="font-bold" style={{ fontSize: '0.85rem' }}>{n.title}</p>
                  <p className="text-sm text-muted">{new Date(n.date).toLocaleDateString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
