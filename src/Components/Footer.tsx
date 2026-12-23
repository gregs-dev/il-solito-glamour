import { links } from "../links";
import "./Footer.css";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <h2>See you at the table</h2>
      <div className="footer-info">
        <div>
          <h3>Visit us</h3>
          <p>123 Pasta Street, São Paulo</p>
        </div>
        <div>
          <h3>Opening hours</h3>
          <p>Tuesday to Sunday, 12 pm to 11 pm</p>
        </div>
        <div>
          <h3>Talk to us</h3>
          <a href="mailto:ciao@ilsolito.example">ciao@ilsolito.example</a>
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
