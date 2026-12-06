import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './ArticleDetails.css';

export default function ArticleDetails() {
  const { id } = useParams();
  const { articles } = useApp();
  const article = articles.find(a => a.id === Number(id));

  if (!article) return (
    <div className="empty-state section">
      <div className="icon">📰</div>
      <h3>Article not found</h3>
      <Link to="/articles" className="btn btn-primary mt-2">Back to Articles</Link>
    </div>
  );

  const related = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/articles">Articles</Link> / <span>{article.title}</span>
          </div>
        </div>
      </div>

      <div className="container section-sm article-detail-layout">
        <div className="article-main">
          <Link to="/articles" className="btn btn-ghost btn-sm mb-3"><ArrowLeft size={16} /> Back to Articles</Link>
          <img src={article.image} alt={article.title} className="article-hero-img" />
          <div className="article-detail-body">
            <span className="article-cat-badge">{article.category}</span>
            <h1>{article.title}</h1>
            <div className="article-meta" style={{ marginTop: '0.75rem' }}>
              <span><User size={14} /> {article.author}</span>
              <span><Calendar size={14} /> {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <p className="article-full-content">{article.content}</p>
            <div className="article-tags mt-2">
              {article.tags.map(t => <span key={t} className="tag"><Tag size={10} /> {t}</span>)}
            </div>
          </div>
        </div>

        <aside className="article-sidebar">
          <div className="card card-body">
            <h4>Related Articles</h4>
            {related.length === 0 ? <p className="text-muted text-sm">No related articles</p> : related.map(a => (
              <Link key={a.id} to={`/articles/${a.id}`} className="related-article-item">
                <img src={a.image} alt={a.title} />
                <div>
                  <p className="font-bold" style={{ fontSize: '0.85rem' }}>{a.title}</p>
                  <p className="text-sm text-muted">{new Date(a.date).toLocaleDateString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
