import { useState } from 'react';
import { Star, ThumbsUp, Zap, Heart } from 'lucide-react';

const REACTIONS = [
  { emoji: '😐', label: 'Meh', score: 1, color: '#94a3b8' },
  { emoji: '🙂', label: 'Okay', score: 2, color: '#f59e0b' },
  { emoji: '😊', label: 'Good', score: 3, color: '#10b981' },
  { emoji: '🤩', label: 'Loved it!', score: 4, color: '#1a56db' },
];

const QUICK_TAGS = [
  '⚡ Super Fast', '🎯 Accurate GST', '📱 Easy to Use',
  '💡 Smart Features', '🔒 Secure', '📊 Great Reports',
];

export default function FeedbackSection() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [starHover, setStarHover] = useState(0);
  const [starRating, setStarRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [comment, setComment] = useState('');

  const toggleTag = (t) => {
    setSelectedTags(prev =>
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    );
  };

  const handleSubmit = () => {
    if (starRating === 0 && !selected) return;
    setSubmitted(true);
  };

  const displayRating = starHover || starRating;

  if (submitted) {
    return (
      <section className="fb-section">
        <div className="container">
          <div className="fb-success">
            <div className="fb-success-icon">
              <Heart size={32} fill="white" color="white" />
            </div>
            <h2 className="fb-success-title">Thank You! 🎉</h2>
            <p className="fb-success-msg">Your feedback helps us build a better PraNaga for every Indian business. We truly appreciate it!</p>
            <div className="fb-success-badges">
              <span>⭐ {starRating}.0 / 5.0</span>
              {selected && <span>{REACTIONS.find(r=>r.score===selected)?.emoji} {REACTIONS.find(r=>r.score===selected)?.label}</span>}
            </div>
          </div>
        </div>
        <style>{fbStyles}</style>
      </section>
    );
  }

  return (
    <section className="fb-section" id="feedback">
      <div className="container">
        <div className="fb-wrapper">
          {/* Left: Header */}
          <div className="fb-left">
            <div className="section-tag">
              <ThumbsUp size={12} /> Share Your Experience
            </div>
            <h2 className="fb-title">
              How Useful is<br />
              <span>PraNaga</span> for<br />
              Your Business?
            </h2>
            <p className="fb-subtitle">
              Your honest feedback shapes every feature we build next. Takes only 30 seconds.
            </p>
            <div className="fb-avg">
              <div className="fb-avg-stars">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={20} fill={i <= 4 ? '#f59e0b' : 'none'} color="#f59e0b" strokeWidth={1.5} />
                ))}
              </div>
              <div className="fb-avg-info">
                <span className="fb-avg-num">4.42</span>
                <span className="fb-avg-label">Average from 32,318 businesses</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="fb-right">
            {/* Star Rating */}
            <div className="fb-block">
              <p className="fb-block-label">Rate your experience</p>
              <div className="fb-stars">
                {[1,2,3,4,5].map(i => (
                  <button
                    key={i}
                    className={`fb-star-btn ${i <= displayRating ? 'fb-star-lit' : ''}`}
                    onMouseEnter={() => setStarHover(i)}
                    onMouseLeave={() => setStarHover(0)}
                    onClick={() => setStarRating(i)}
                  >
                    <Star
                      size={36}
                      fill={i <= displayRating ? '#f59e0b' : 'none'}
                      color={i <= displayRating ? '#f59e0b' : '#cbd5e1'}
                      strokeWidth={1.5}
                    />
                  </button>
                ))}
                {displayRating > 0 && (
                  <span className="fb-star-label">
                    {['','Poor','Fair','Good','Very Good','Excellent!'][displayRating]}
                  </span>
                )}
              </div>
            </div>

            {/* Reaction */}
            <div className="fb-block">
              <p className="fb-block-label">How did PraNaga make you feel?</p>
              <div className="fb-reactions">
                {REACTIONS.map(r => (
                  <button
                    key={r.score}
                    className={`fb-reaction ${selected === r.score ? 'fb-reaction-active' : ''}`}
                    style={selected === r.score ? {'--r-color': r.color} : {}}
                    onMouseEnter={() => setHovered(r.score)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setSelected(r.score)}
                  >
                    <span className="fb-reaction-emoji"
                      style={{transform: (hovered === r.score || selected === r.score) ? 'scale(1.25)' : 'scale(1)'}}>
                      {r.emoji}
                    </span>
                    <span className="fb-reaction-label" style={selected === r.score ? {color: r.color, fontWeight: 700} : {}}>
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Tags */}
            <div className="fb-block">
              <p className="fb-block-label">What did you love? (optional)</p>
              <div className="fb-tags">
                {QUICK_TAGS.map(t => (
                  <button
                    key={t}
                    className={`fb-tag ${selectedTags.includes(t) ? 'fb-tag-active' : ''}`}
                    onClick={() => toggleTag(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="fb-block">
              <p className="fb-block-label">Any suggestions? (optional)</p>
              <textarea
                className="fb-textarea"
                placeholder="Tell us what you'd love to see improved or added..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                rows={2}
              />
            </div>

            <button
              className={`fb-submit ${(starRating > 0 || selected) ? 'fb-submit-ready' : ''}`}
              onClick={handleSubmit}
              disabled={starRating === 0 && !selected}
            >
              <Zap size={16} strokeWidth={2.5} />
              Submit Feedback
            </button>
          </div>
        </div>
      </div>
      <style>{fbStyles}</style>
    </section>
  );
}

const fbStyles = `
  .fb-section {
    padding: 52px 0 56px;
    background: linear-gradient(160deg, #f0f4ff 0%, #fafbff 60%, #f8fafc 100%);
    font-family: 'Poppins', sans-serif;
  }
  .fb-wrapper {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: clamp(40px, 6vw, 80px);
    align-items: flex-start;
  }
  @media (max-width: 860px) { .fb-wrapper { grid-template-columns: 1fr; } }

  .fb-left { display: flex; flex-direction: column; gap: 20px; }
  .fb-title {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    font-weight: 800;
    color: var(--gray-900);
    line-height: 1.15;
  }
  .fb-title span { color: var(--blue-500); }
  .fb-subtitle {
    font-size: 0.95rem;
    color: var(--gray-500);
    line-height: 1.7;
    font-family: 'Poppins', sans-serif;
  }
  .fb-avg {
    display: flex;
    align-items: center;
    gap: 14px;
    background: white;
    border: 1px solid var(--gray-200);
    border-radius: var(--radius-lg);
    padding: 16px 20px;
    box-shadow: var(--shadow-sm);
  }
  .fb-avg-stars { display: flex; gap: 2px; }
  .fb-avg-num {
    font-family: 'Poppins', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--gray-900);
    display: block;
  }
  .fb-avg-label { font-size: 0.75rem; color: var(--gray-400); display: block; font-family: 'Poppins', sans-serif; }

  /* Right form */
  .fb-right {
    background: white;
    border: 1px solid var(--gray-200);
    border-radius: var(--radius-xl);
    padding: clamp(24px, 4vw, 36px);
    box-shadow: 0 8px 40px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .fb-block { display: flex; flex-direction: column; gap: 10px; }
  .fb-block-label {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--gray-700);
    font-family: 'Poppins', sans-serif;
  }

  .fb-stars { display: flex; align-items: center; gap: 4px; }
  .fb-star-btn { background: none; border: none; cursor: pointer; padding: 4px; transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1); }
  .fb-star-btn:hover, .fb-star-lit { transform: scale(1.12); }
  .fb-star-label {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--blue-500);
    margin-left: 6px;
    font-family: 'Poppins', sans-serif;
    animation: fadeInUp 0.2s ease;
  }

  .fb-reactions { display: flex; gap: 8px; }
  .fb-reaction {
    flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px;
    padding: 12px 8px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-md);
    background: var(--gray-50);
    cursor: pointer;
    transition: all 0.22s ease;
    font-family: 'Poppins', sans-serif;
  }
  .fb-reaction:hover { border-color: var(--gray-300); background: white; }
  .fb-reaction-active {
    border-color: var(--r-color) !important;
    background: white !important;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  }
  .fb-reaction-emoji { font-size: 1.5rem; transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1); display: block; }
  .fb-reaction-label { font-size: 0.7rem; color: var(--gray-500); font-weight: 600; }

  .fb-tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .fb-tag {
    padding: 6px 14px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-full);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--gray-600);
    background: var(--gray-50);
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: 'Poppins', sans-serif;
  }
  .fb-tag:hover { border-color: var(--blue-300); color: var(--blue-500); background: var(--blue-50); }
  .fb-tag-active {
    background: var(--blue-500) !important;
    color: white !important;
    border-color: var(--blue-500) !important;
    box-shadow: 0 4px 12px rgba(26,86,219,0.25);
  }

  .fb-textarea {
    width: 100%;
    padding: 12px 14px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-md);
    font-size: 0.88rem;
    font-family: 'Poppins', sans-serif;
    color: var(--gray-800);
    resize: none;
    outline: none;
    transition: border-color 0.2s ease;
    line-height: 1.6;
  }
  .fb-textarea:focus { border-color: var(--blue-400); box-shadow: 0 0 0 3px rgba(26,86,219,0.08); }

  .fb-submit {
    width: 100%;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 13px;
    border-radius: var(--radius-full);
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    background: var(--gray-200);
    color: var(--gray-400);
    border: none;
    cursor: not-allowed;
    transition: all 0.3s ease;
  }
  .fb-submit-ready {
    background: var(--blue-500) !important;
    color: white !important;
    cursor: pointer !important;
    box-shadow: 0 6px 22px rgba(26,86,219,0.3);
  }
  .fb-submit-ready:hover { background: var(--blue-400) !important; transform: translateY(-2px); }

  /* Success State */
  .fb-success {
    display: flex; flex-direction: column; align-items: center; gap: 20px;
    text-align: center; padding: 60px 20px;
    animation: fadeInUp 0.5s ease;
  }
  .fb-success-icon {
    width: 72px; height: 72px;
    background: linear-gradient(135deg, var(--blue-500), var(--blue-400));
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    animation: scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
    box-shadow: 0 12px 36px rgba(26,86,219,0.35);
  }
  .fb-success-title {
    font-family: 'Poppins', sans-serif;
    font-size: 2rem; font-weight: 800; color: var(--gray-900);
  }
  .fb-success-msg {
    font-size: 1rem; color: var(--gray-500); max-width: 460px; line-height: 1.7;
    font-family: 'Poppins', sans-serif;
  }
  .fb-success-badges {
    display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;
  }
  .fb-success-badges span {
    background: var(--blue-50);
    border: 1px solid var(--blue-200);
    color: var(--blue-600);
    padding: 6px 16px;
    border-radius: var(--radius-full);
    font-size: 0.88rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
  }
`;
