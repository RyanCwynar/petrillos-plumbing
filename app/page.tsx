"use client";

export default function Home() {
  return (
    <>
      {/* Demo Banner */}
      <div className="demo-banner">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io">Learn More</a>
      </div>

      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <a href="#" className="logo">Petrillo&apos;s Plumbing</a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="tel:5612762220" className="nav-cta">Call Now</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Honest & Reliable Plumbing Services in Delray Beach</h1>
          <p>Serving South Florida for over 20 years. Licensed, insured, and committed to quality workmanship on every job.</p>
          <div className="hero-buttons">
            <a href="tel:5612762220" className="btn-primary">📞 (561) 276-2220</a>
            <a href="#services" className="btn-secondary">View Services</a>
          </div>
          <div className="hero-badges">
            <span>✓ Licensed CFC1428799</span>
            <span>✓ Insured</span>
            <span>✓ 10% Off Any Service</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Plumbing Services</h2>
          <p className="section-subtitle">Professional plumbing solutions for residential and commercial properties</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>General Plumbing</h3>
              <p>Repairs, installations, and maintenance for all your plumbing needs. From leaky faucets to pipe replacements.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚿</div>
              <h3>Bath & Kitchen Remodeling</h3>
              <p>Transform your bathroom or kitchen with professional plumbing installations and upgrades.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔥</div>
              <h3>Water Heaters</h3>
              <p>Installation, repair, and replacement of traditional and tankless water heaters.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏗️</div>
              <h3>Sewer Installation & Repair</h3>
              <p>Complete sewer line services including installation, repair, and replacement.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛁</div>
              <h3>Hot Tubs & Jacuzzis</h3>
              <p>Expert plumbing services for hot tub and jacuzzi installation and maintenance.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏢</div>
              <h3>Commercial Plumbing</h3>
              <p>Full-service commercial plumbing to keep your business running smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="why-us">
        <div className="container">
          <h2>Why Choose Petrillo&apos;s Plumbing?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-number">20+</div>
              <h4>Years Experience</h4>
              <p>Trusted service in Delray Beach and surrounding areas</p>
            </div>
            <div className="feature">
              <div className="feature-number">✓</div>
              <h4>Licensed & Insured</h4>
              <p>Fully licensed (CFC1428799) for your peace of mind</p>
            </div>
            <div className="feature">
              <div className="feature-number">10%</div>
              <h4>Discount Available</h4>
              <p>Save on any service - up to $250 off labor</p>
            </div>
            <div className="feature">
              <div className="feature-number">⭐</div>
              <h4>Quality Work</h4>
              <p>Personal service and dedication to every customer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Need a Plumber?</h2>
          <p>Call now for fast, reliable service. 10% off any service!</p>
          <a href="tel:5612762220" className="btn-primary btn-large">📞 (561) 276-2220</a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <h4>📍 Address</h4>
                <p>1855 Dr Andres Way #3<br />Delray Beach, FL 33445</p>
              </div>
              <div className="contact-item">
                <h4>📞 Phone</h4>
                <p><a href="tel:5612762220">(561) 276-2220</a></p>
              </div>
              <div className="contact-item">
                <h4>📠 Fax</h4>
                <p>(561) 276-2219</p>
              </div>
              <div className="contact-item">
                <h4>📧 Email</h4>
                <p><a href="mailto:plumberjp@bellsouth.net">plumberjp@bellsouth.net</a></p>
              </div>
              <div className="contact-item">
                <h4>🪪 License</h4>
                <p>CFC1428799</p>
              </div>
            </div>
            <div className="contact-map">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.0!2d-80.1!3d26.46!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI3JzM2LjAiTiA4MMKwMDYnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%" 
                height="300" 
                style={{border: 0, borderRadius: '12px'}} 
                allowFullScreen 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Petrillo&apos;s Plumbing Services, Inc. All rights reserved.</p>
          <p className="footer-license">Licensed & Insured | CFC1428799</p>
        </div>
      </footer>

      {/* Tracking Pixel */}
      <script dangerouslySetInnerHTML={{__html: `
        (function() {
          const params = new URLSearchParams(window.location.search);
          const ref = params.get('ref');
          if (ref) {
            const img = new Image();
            img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
          }
        })();
      `}} />

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #0066cc;
          --primary-dark: #004d99;
          --accent: #f59e0b;
          --text: #1f2937;
          --text-light: #6b7280;
          --bg: #ffffff;
          --bg-alt: #f3f4f6;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          color: var(--text);
          line-height: 1.6;
        }

        /* Demo Banner */
        .demo-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: var(--accent);
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          z-index: 1001;
        }
        .demo-banner a { color: white; text-decoration: underline; }

        /* Navigation */
        nav {
          position: fixed;
          top: 36px;
          left: 0;
          right: 0;
          background: white;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
          padding: 1rem 2rem;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--text);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .nav-cta {
          background: var(--primary);
          color: white !important;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.2s;
        }

        .nav-cta:hover {
          background: var(--primary-dark);
        }

        /* Container */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Hero */
        .hero {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          padding: 10rem 2rem 5rem;
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 2.75rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .btn-primary {
          background: var(--accent);
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .btn-secondary {
          background: rgba(255,255,255,0.2);
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          border: 2px solid white;
          transition: background 0.2s;
        }

        .btn-secondary:hover {
          background: rgba(255,255,255,0.3);
        }

        .btn-large {
          padding: 1.25rem 2.5rem;
          font-size: 1.25rem;
        }

        .hero-badges {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          font-size: 0.95rem;
          opacity: 0.9;
        }

        /* Services */
        .services {
          padding: 5rem 2rem;
          background: var(--bg);
        }

        .services h2, .why-us h2, .contact h2, .cta-section h2 {
          text-align: center;
          font-size: 2.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          text-align: center;
          color: var(--text-light);
          font-size: 1.1rem;
          margin-bottom: 3rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .service-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--primary);
        }

        .service-card p {
          color: var(--text-light);
          line-height: 1.6;
        }

        /* Why Us */
        .why-us {
          padding: 5rem 2rem;
          background: var(--bg-alt);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .feature {
          text-align: center;
          padding: 2rem;
        }

        .feature-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .feature h4 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .feature p {
          color: var(--text-light);
          font-size: 0.95rem;
        }

        /* CTA Section */
        .cta-section {
          padding: 5rem 2rem;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          text-align: center;
        }

        .cta-section p {
          font-size: 1.25rem;
          margin: 1rem 0 2rem;
          opacity: 0.9;
        }

        /* Contact */
        .contact {
          padding: 5rem 2rem;
          background: var(--bg);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-top: 3rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item h4 {
          font-size: 1rem;
          margin-bottom: 0.25rem;
          color: var(--primary);
        }

        .contact-item p {
          color: var(--text);
        }

        .contact-item a {
          color: var(--primary);
          text-decoration: none;
        }

        .contact-item a:hover {
          text-decoration: underline;
        }

        /* Footer */
        footer {
          background: var(--text);
          color: white;
          padding: 2rem;
          text-align: center;
        }

        .footer-license {
          margin-top: 0.5rem;
          opacity: 0.7;
          font-size: 0.9rem;
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .demo-banner {
            font-size: 0.7rem;
            padding: 0.4rem 0.5rem;
          }

          nav {
            top: 28px;
            padding: 0.75rem 1rem;
          }

          .logo {
            font-size: 1rem;
          }

          .nav-links {
            display: none;
          }

          .nav-cta {
            padding: 0.5rem 0.75rem;
            font-size: 0.85rem;
            white-space: nowrap;
          }

          .hero {
            padding: 8rem 1.5rem 3rem;
          }

          .hero h1 {
            font-size: 1.75rem;
          }

          .hero p {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .btn-primary, .btn-secondary {
            width: 100%;
            max-width: 280px;
            text-align: center;
          }

          .hero-badges {
            flex-direction: column;
            gap: 0.5rem;
          }

          .services, .why-us, .contact, .cta-section {
            padding: 3rem 1rem;
          }

          .services h2, .why-us h2, .contact h2, .cta-section h2 {
            font-size: 1.75rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .feature {
            padding: 1rem;
          }

          .feature-number {
            font-size: 2rem;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }

          .contact-map {
            order: -1;
          }
        }

        @media (max-width: 480px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
