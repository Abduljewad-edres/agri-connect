import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Articles.css';

const CATEGORIES = ['All', 'irrigation', 'fertilizer', 'pest-management', 'greenhouse', 'organic', 'livestock'];

export default function Articles() {
  const { articles } = useApp();
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? articles : articles.filter(a => a.category === active);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Agricultural Articles</h1>
          <p>Tips, guides and knowledge to help you farm smarter</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>Articles</span></div>
        </div>
      </div>

      <div className="container section-sm">
        <div className="article-cats">
          {CATEGORIES.map(c => (
            <button key={c} className={`cat-tab${active === c ? ' active' : ''}`} onClick={() => setActive(c)}>
              {c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="articles-grid">
          {filtered.map(article => (
            <Link key={article.id} to={`/articles/${article.id}`} className="article-card card">
              <div className="article-img">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="article-cat-badge">{article.category}</span>
              </div>
              <div className="card-body">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-excerpt text-muted text-sm">{article.excerpt}</p>
                <div className="article-meta">
                  <span><User size={13} /> {article.author}</span>
                  <span><Calendar size={13} /> {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="article-tags">
                  {article.tags.slice(0, 3).map(t => <span key={t} className="tag"><Tag size={10} /> {t}</span>)}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state"><div className="icon">📰</div><h3>No articles in this category</h3></div>
        )}
      </div>
    </div>
  );
}
