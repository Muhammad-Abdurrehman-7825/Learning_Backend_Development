import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="home-section">
      
      {/* Editorial Hero Card */}
      <main className="home-hero-card">
        <div className="home-pill">
          <span className="home-pill-pulse" />
          <span>Human-first visual journal</span>
        </div>

        <h1 className="home-title">
          A quieter place to share <em>real</em> moments.
        </h1>

        <p className="home-subtitle">
          No algorithmic noise or clutter—just full-frame photography, unhurried stories, and authentic snapshots from your community.
        </p>

        <div className="home-actions">
          <button
            className="btn-primary"
            onClick={() => navigate('/feed')}
          >
            Explore Live Feed →
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate('/create-post')}
          >
            Share a Moment
          </button>
        </div>
      </main>

      {/* Tactile Bento Cards */}
      <div className="home-bento-grid">
        <article className="bento-card" onClick={() => navigate('/feed')}>
          <div className="bento-icon">✦</div>
          <div>
            <h3>Curated Stream</h3>
            <p>Full-aspect photography displayed cleanly without awkward crops.</p>
          </div>
        </article>

        <article className="bento-card" onClick={() => navigate('/create-post')}>
          <div className="bento-icon">+</div>
          <div>
            <h3>Instant Studio</h3>
            <p>Preview your shot, write your caption, and publish in seconds.</p>
          </div>
        </article>

        <article className="bento-card" onClick={() => navigate('/feed')}>
          <div className="bento-icon">◈</div>
          <div>
            <h3>Verified Captures</h3>
            <p>Clear timestamps and original upload provenance on every post.</p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Home;