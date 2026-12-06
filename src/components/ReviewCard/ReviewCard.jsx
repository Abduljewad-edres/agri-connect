import { Star } from 'lucide-react';
import './ReviewCard.css';

export default function ReviewCard({ review }) {
  return (
    <div className="review-card card card-body">
      <div className="review-header">
        <div className="reviewer-avatar">{review.userName[0]}</div>
        <div>
          <p className="reviewer-name">{review.userName}</p>
          <p className="review-date text-sm text-muted">{review.date}</p>
        </div>
        <div className="stars" style={{ marginLeft: 'auto' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} fill={i < review.rating ? 'currentColor' : 'none'} />
          ))}
        </div>
      </div>
      <p className="review-comment">{review.comment}</p>
    </div>
  );
}
