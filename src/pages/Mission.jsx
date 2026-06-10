export default function Mission() {
  return (
    <div className="page mission-page">
      <div className="page-header">
        <h1 className="page-title">Our <span className="text-green">Mission</span></h1>
        <p className="page-desc">Bringing the islands to you, sustainably</p>
      </div>
      <div className="mission-content">
        <div className="mission-gel-card mission-card-large">
          <div className="mission-icon">🌴</div>
          <h2>Sustainable Harvest</h2>
          <p>We partner with family-owned farms across the Philippines, Thailand, and Sri Lanka. Every coconut is hand-picked at peak ripeness to ensure the sweetest, most nutrient-rich water.</p>
        </div>
        <div className="mission-row">
          <div className="mission-gel-card">
            <div className="mission-icon">♻️</div>
            <h2>Eco Packaging</h2>
            <p>100% recyclable Tetra Pak cartons. No plastic waste. Our bottles are made from plant-based materials.</p>
          </div>
          <div className="mission-gel-card">
            <div className="mission-icon">💚</div>
            <h2>Community First</h2>
            <p>10% of every purchase goes back to support coconut farming communities with fair wages and education.</p>
          </div>
        </div>
        <div className="mission-row">
          <div className="mission-gel-card">
            <div className="mission-icon">🌊</div>
            <h2>Ocean Cleanup</h2>
            <p>For every case sold, we fund the removal of 1kg of plastic from the ocean. Clean water for you, cleaner oceans for all.</p>
          </div>
          <div className="mission-gel-card">
            <div className="mission-icon">🌿</div>
            <h2>No Additives</h2>
            <p>No added sugar. No preservatives. No concentrates. Just pure, natural coconut water as nature intended.</p>
          </div>
        </div>
        <div className="mission-stats">
          <div className="mission-stat">
            <span className="mission-stat-number">5M+</span>
            <span className="mission-stat-label">Coconuts Harvested</span>
          </div>
          <div className="mission-stat">
            <span className="mission-stat-number">50K+</span>
            <span className="mission-stat-label">Trees Planted</span>
          </div>
          <div className="mission-stat">
            <span className="mission-stat-number">100%</span>
            <span className="mission-stat-label">Plastic Neutral</span>
          </div>
        </div>
      </div>
    </div>
  );
}
