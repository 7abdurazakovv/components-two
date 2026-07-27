import React from "react";

function Footer() {
  return (
    <footer className="cyber-footer">
      {/* Yuqori qism: Ustunlar */}
      <div className="footer-top">
        <div className="footer-col">
          <h3 className="footer-brand">NEON_CORP</h3>
          <p>Kelajak texnologiyalarini bugun brendingizga olib kiramiz.</p>
          <div className="cyber-status">
            <span className="dot"></span> MATRIX_CONNECTED
          </div>
        </div>

        <div className="footer-col">
          <h4>NAVIGATSIYA</h4>
          <ul>
            <li>
              <a href="#hero">// Bosh sahifa</a>
            </li>
            <li>
              <a href="#services">// Xizmatlar</a>
            </li>
            <li>
              <a href="#portfolio">// Loyihalar</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>PROTOKOLLAR</h4>
          <ul>
            <li>
              <a href="#">// Maxfiylik siyosati</a>
            </li>
            <li>
              <a href="#">// Xavfsizlik kodi</a>
            </li>
            <li>
              <a href="#">// API Hujjatlar</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>ALOQA</h4>
          <p>NET_ID: #7709-X</p>
          <p>EMAIL: system@neoncorp.io</p>
          <div className="footer-socials">
            <a
              href="https://t.me/faridun_abdurazakov"
              target="_blank"
              rel="noreferrer"
            >
              [TELEGRAM]
            </a>
            <a
              href="https://github.com/7abdurazakovv"
              target="_blank"
              rel="noreferrer"
            >
              [GITHUB]
            </a>
          </div>
        </div>
      </div>

      {/* Pastki qism */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NEON_CORP. ALL RIGHTS RESERVED.</p>
        <p className="glitch-text">CYBER_BUILD_V3.0.4</p>
      </div>
    </footer>
  );
}

export default Footer;
