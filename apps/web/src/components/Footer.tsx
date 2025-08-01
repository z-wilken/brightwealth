
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link href="/stories">All Stories</Link></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#authors">Authors</a></li>
              <li><a href="#newsletter">Newsletter</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Community</h3>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#guidelines">Community Guidelines</a></li>
              <li><Link href="/stories/new">Submit Story</Link></li>
              <li><a href="#events">Events</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Resources</h3>
            <ul>
              <li><a href="#tools">Financial Tools</a></li>
              <li><a href="#guides">Growth Guides</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#podcast">Podcast</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="social-links">
            <a href="https://twitter.com/brightwealth" target="_blank" rel="noopener noreferrer"></a>
            <a href="https://instagram.com/brightwealth" target="_blank" rel="noopener noreferrer"></a>
            <a href="https://linkedin.com/company/brightwealth" target="_blank" rel="noopener noreferrer"></a>
            <a href="https://youtube.com/brightwealth" target="_blank" rel="noopener noreferrer"></a>
          </div>
          <p>&copy; 2024 BrightWealth Community. All rights reserved.</p>
          <p style={{ marginTop: '10px', fontSize: '14px' }}>
            <em>Disclaimer: Content provided is for educational purposes only and does not constitute personalized financial advice.
              Please consult with qualified financial professionals for personalized guidance.</em>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
