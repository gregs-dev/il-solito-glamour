import logo from "../assets/Logo.png";
import "./Navbar.css";
import { links } from "../links";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="" className="navbar-logo" />
        <h3 aria-label="Il Solito">
          <span className="letter-i">I</span>
          <span className="letter-l">l</span>{" "}
          <span className="letter-s">S</span>
          <span className="letter-o">o</span>
          <span className="letter-l">l</span>
          <span className="letter-i">i</span>
          <span className="letter-t">t</span>
          <span className="letter-oo">o</span>
        </h3>
      </div>
      <nav className="navbar-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="navbar-actions">
        <a href="/sign-in" className="cta">
          Sign in
        </a>
      </div>
    </header>
  );
}
