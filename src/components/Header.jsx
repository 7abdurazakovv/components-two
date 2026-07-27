import React from "react";

function Header() {
  return (
    <header>
      <div className="container cyber-header">
        <div className="cyber-logo">NEON_CORP</div>

        <nav className="cyber-nav">
          <a href="#hero">// BOSH_SAHIFA</a>
          <a href="#stats">// STATISTIKA</a>
          <a href="#services">// XIZMATLAR</a>
          <a href="#portfolio">// LOYIHALAR</a>
          <a href="#faq">// FAQ</a>
        </nav>

        <button className="cyber-btn">
          SYSTEM_LOG
        </button>
      </div>
    </header>
  );
}

export default Header;