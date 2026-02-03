import React from 'react';

export default function LandingPage({ onStart }) {
  const scrollToFeatures = () => {
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-root">
      <nav className="landing-nav">
        <div className="brand" style={{ fontSize: 28, fontWeight: '900', letterSpacing: '-1px' }}>
          ⚡ NO-CODE <span className="gradient-text">BUILDER</span>
        </div>
        <div className="nav-links" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <span style={{ cursor: 'pointer', fontWeight: '600' }} onClick={scrollToFeatures}>Features</span>
          <button className="action-btn btn-primary" onClick={onStart}>Launch Editor</button>
        </div>
      </nav>

      <div className="landing-hero">
        <div className="hero-content">
          <div className="section-label" style={{ textAlign: 'left' }}>AI-POWERED DESIGN ENGINE</div>
          <h1 className="hero-title">Create Premium Websites <br/> <span className="gradient-text">In Minutes, Not Weeks</span></h1>
          <p className="hero-subtitle">
            The world's most intuitive drag-and-drop builder for professional, high-performance web experiences. 
            No technical skills required. Clean code guaranteed.
          </p>
          <div className="hero-btns">
            <button className="action-btn btn-primary large" onClick={onStart}>Start Building — It's Free</button>
            <button className="action-btn btn-ghost large" onClick={scrollToFeatures}>Explore Components</button>
          </div>
          
          <div className="hero-stats" style={{ display: 'flex', gap: '40px', marginTop: '60px' }}>
             <div><div style={{ fontSize: '24px', fontWeight: '800' }}>10k+</div><div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Active Users</div></div>
             <div><div style={{ fontSize: '24px', fontWeight: '800' }}>99%</div><div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Satisfaction</div></div>
             <div><div style={{ fontSize: '24px', fontWeight: '800' }}>0.0ms</div><div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Cold Start</div></div>
          </div>
        </div>
        <div className="hero-image-container">
           <img src="/hero-mockup.png" className="floating-mockup" alt="Builder interface mockup" />
           <div className="hero-glow"></div>
        </div>
      </div>

      <section className="landing-features" id="features-section">
        <div className="section-label">CORE ARCHITECTURE</div>
        <h2 className="section-title">Professional power, <span className="gradient-text">simplified</span></h2>
        <div className="bento-grid">
           <div className="bento-item large">
             <div className="bento-icon">🚀</div>
             <div className="section-label" style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'left' }}>PERFORMANCE FIRST</div>
             <h3>Zero-Runtime Code Export</h3>
             <p>Generate pure HTML/CSS that loads instantly. No heavy frameworks, no unnecessary scripts, just raw performance for your SEO and user experience.</p>
           </div>
           <div className="bento-item">
             <div className="bento-icon">🛡️</div>
             <h3>Cloud Autosave</h3>
             <p>Your work is persisted in real-time. Close your browser, switch devices—your project is always exactly where you left it.</p>
           </div>
           <div className="bento-item">
              <div className="bento-icon">🎨</div>
              <h3>Pixel-Perfect Contols</h3>
              <p>Total control over every margin, padding, and color hex code. Design without limits using our premium system.</p>
           </div>
           <div className="bento-item side">
             <div className="bento-icon">📱</div>
             <h3>Contextual Preview</h3>
             <p>Instantly toggle between mobile, tablet, and desktop views to ensure perfection on every device.</p>
           </div>
        </div>
      </section>

      <section className="landing-features" style={{ padding: '80px 5%' }}>
          <div className="section-label">HOW IT WORKS</div>
          <h2 className="section-title">Three steps to deployment</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
              <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white', fontWeight: '800' }}>1</div>
                  <h3>Select Template</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Choose from curated, high-converting templates to kickstart your project.</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white', fontWeight: '800' }}>2</div>
                  <h3>Customize Visually</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Drag components and edit properties with our lightning-fast visual editor.</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white', fontWeight: '800' }}>3</div>
                  <h3>Export & Host</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Download your production-ready code and deploy it anywhere in seconds.</p>
              </div>
          </div>
      </section>

      <section className="landing-features" style={{ background: 'var(--bg-panel)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="section-label">PREMIUM TEMPLATES</div>
        <h2 className="section-title">Ready-to-use base for your next big idea</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
          {['Corporate Landing', 'Creative Portfolio', 'SaaS Product Page', 'Modern Blog'].map((template) => (
            <div key={template} className="bento-item" style={{ textAlign: 'center', padding: '30px' }}>
              <div style={{ height: '200px', background: 'var(--bg-app)', borderRadius: '16px', marginBottom: '20px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                 <div style={{ transform: 'scale(0.8)', opacity: 0.4 }}>
                    <div style={{ width: '100px', height: '10px', background: 'var(--primary)', marginBottom: '5px' }}></div>
                    <div style={{ width: '150px', height: '10px', background: 'var(--border-color)', marginBottom: '5px' }}></div>
                    <div style={{ width: '120px', height: '10px', background: 'var(--border-color)' }}></div>
                 </div>
              </div>
              <h4 style={{ margin: 0 }}>{template}</h4>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-banner" style={{ background: 'var(--gradient-main)', color: 'white' }}>
        <h2 style={{ color: 'white' }}>Build your dream website today</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '40px', fontSize: '18px' }}>Join thousands of creators who are building the fast way.</p>
        <button className="action-btn" style={{ background: 'white', color: 'var(--primary)', padding: '16px 40px', fontSize: '18px', fontWeight: '800', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }} onClick={onStart}>Get Started For Free</button>
      </div>

      <footer className="landing-footer">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div className="brand" style={{ fontSize: 20 }}>⚡ NO-CODE BUILDER</div>
            <div style={{ display: 'flex', gap: '40px' }}>
                <span>Privacy</span>
                <span>Terms</span>
                <span>Twitter</span>
                <span>Github</span>
            </div>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '40px 0' }} />
        <p>© 2026 No-Code Builder. All rights reserved.</p>
      </footer>
    </div>
  );
}
