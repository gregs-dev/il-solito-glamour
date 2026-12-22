import logo from "../assets/Logo.png";
import "./Navbar.css";

type NavLink = {
  label: string;
  href: string;
};

const links: NavLink[] = [
  {
    label: "About us",
    href: "#about",
  },

  {
    label: "Dishes",
    href: "#dishes",
  },
  {
    label: "The usual",
    href: "#theusual",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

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
        <a href="#menu" className="button">
          View menu
        </a>
      </div>
    </header>
  );
}
