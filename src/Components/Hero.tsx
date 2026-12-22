import plate from "../assets/Plate.png";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <h1 className="hero-title">
        <span className="hero-left">
          The
          <br />
          usual
        </span>
        <img src={plate} alt="" className="hero-plate" />
        <span className="hero-right">
          made
          <br />
          fresh.
        </span>
      </h1>
      <p className="hero-subtitle">
        Everyday Italian food for people who already know what they want.
      </p>

      <a href="#menu" className="hero-bubble">
        Show me the menu
      </a>
    </section>
  );
}
