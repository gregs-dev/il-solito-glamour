import "./About.css";
import { Link } from "react-router";
import { Noodles } from "./Noodles";

export function About() {
  return (
    <section id="about" className="about">
      <Noodles />
      <div className="about-text">
        <h2>The place you keep coming back to</h2>
        <p>
          In Italy, "il solito" is what you tell the waiter when you want the
          usual. That is how we got our name.
        </p>
        <p>
          We roll our pasta every morning, and it has won the Italian pasta
          championship. Our favorite prize is still seeing you come back.
        </p>
        <Link to="/our-story" className="about-cta">
          Read our story
        </Link>
      </div>
    </section>
  );
}
