import { links } from "../links";
import { Link } from "react-router";
import { useVisible } from "../useVisible";
import { Title } from "./Title";
import "./Footer.css";

export function Footer() {
  const { ref, visible } = useVisible<HTMLElement>();

  return (
    <footer
      ref={ref}
      id="contact"
      className={visible ? "footer visible" : "footer"}
    >
      <Title text="See you at the table" />
      <div className="footer-info reveal">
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
          <Link key={link.href} to={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
