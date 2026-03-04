import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>LUMIÈRE</h3>
            <p>Mejore su estilo para las ocasiones más memorables de la vida a través del alquiler de lujo sustentable y la sastrería a medida.</p>
            <div className="social-links">
              <div className="social-icon"><iconify-icon icon="lucide:instagram"></iconify-icon></div>
              <div className="social-icon"><iconify-icon icon="lucide:facebook"></iconify-icon></div>
              <div className="social-icon"><iconify-icon icon="lucide:twitter"></iconify-icon></div>
            </div>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-links">
              <div className="footer-link"><iconify-icon icon="lucide:map-pin"></iconify-icon>123 Fashion Ave, Design District</div>
              <div className="footer-link"><iconify-icon icon="lucide:phone"></iconify-icon>+1 (555) 123-4567</div>
              <div className="footer-link"><iconify-icon icon="lucide:mail"></iconify-icon>contact@lumiere.com</div>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <a href="#" className="footer-link">Cómo Funciona</a>
              <a href="#" className="footer-link">Términos de Alquiler</a>
              <a href="#" className="footer-link">Guía de Tallas</a>
              <a href="#" className="footer-link">FAQ</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">© 2024 Lumière Dresses. All rights reserved.</div>
      </div>
    </footer>
  );
}