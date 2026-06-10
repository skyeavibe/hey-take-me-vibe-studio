const bottleUrl = 'https://static.vecteezy.com/system/resources/previews/056/615/255/non_2x/coconut-water-milk-drink-isolate-transparent-background-png.png';

function AnimatedText({ text, highlight }) {
  if (!highlight) {
    return <span>{text}</span>;
  }
  return (
    <span className="hero-island">
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="float-letter"
          style={{
            animationDelay: `${i * 0.05}s`,
            background: 'linear-gradient(135deg, #81C784, #4FC3F7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export default function Landing({ setPage, playClick }) {
  return (
    <div className="page landing-page">
      <div className="bottle-section">
        <div className="bottle-stats-row bottle-stats-top">
          <span className="bottle-stat">
            <span className="bottle-stat-num">12g</span>
            <span className="bottle-stat-lbl">Natural Sugars</span>
          </span>
          <span className="bottle-stat-divider" />
          <span className="bottle-stat">
            <span className="bottle-stat-num">0g</span>
            <span className="bottle-stat-lbl">Added Sugar</span>
          </span>
        </div>
        <div className="bottle-img-row">
          <span className="bottle-side-tag bottle-tag-left">Pure.</span>
          <div className="bottle-wrapper">
            <div className="bottle-shadow" />
            <img src={bottleUrl} alt="Coconut water" className="coconut-bottle" />
          </div>
          <span className="bottle-side-tag bottle-tag-right">Natural.</span>
        </div>
        <p className="bottle-tagline">
          Straight&nbsp;from&nbsp;the&nbsp;islands. <span className="bottle-stat-inline"><span className="bottle-stat-num-inline">100%</span> Natural</span>
        </p>
      </div>
      <div className="landing-content">
        <h1 className="hero-title">
          <AnimatedText text="Taste the" />
          <br />
          <AnimatedText text="Island" highlight />
        </h1>
        <div className="hero-gel-card">
          <div className="hero-badge">🌴 100% Pure</div>
          <p className="hero-subtitle">
            Hand-picked young coconuts. Pure, natural hydration straight from the tropics.
          </p>
          <div className="hero-actions">
            <button
              className="gel-btn gel-btn-primary ripple-btn"
              onClick={(e) => { rippleEffect(e); playClick(); setPage('shopping'); }}
            >
              <span>Shop Now</span>
              <span className="gel-btn-gloss" />
            </button>
            <button
              className="gel-btn gel-btn-secondary ripple-btn"
              onClick={(e) => { rippleEffect(e); playClick(); setPage('mission'); }}
            >
              <span>Our Story</span>
              <span className="gel-btn-gloss" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function rippleEffect(e) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}
