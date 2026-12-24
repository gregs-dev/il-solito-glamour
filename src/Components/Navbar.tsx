import logo from "../assets/Logo.png";
import "./Navbar.css";
import { links } from "../links";
import { Link } from "react-router";

type NavbarProps = {
  user: string;
};

export function Navbar({ user }: NavbarProps) {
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
          <Link key={link.href} to={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="navbar-actions">
        {user === "" ? (
          <Link to="/sign-in" className="cta">
            Sign in
          </Link>
        ) : (
          <p>Ciao, {user}!</p>
        )}
      </div>
    </header>
  );
}
