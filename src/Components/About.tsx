import "./About.css";
import { Link } from "react-router";
import { useRef, type CSSProperties } from "react";
import { useVisible } from "../useVisible";
import { canMove, gsap, useGSAP } from "../motion";
import { Title } from "./Title";

export function About() {
  const { ref, visible } = useVisible<HTMLDivElement>();
  const sectionRef = useRef<HTMLElement>(null);

  // o toldo se abre enquanto a seção sobe na tela
  useGSAP(() => {
    gsap.matchMedia().add(canMove, () => {
      gsap.from(sectionRef.current, {
        "--awning": 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top 45%",
          scrub: 0.5,
        },
      });
    });
  });

  return (
    <section ref={sectionRef} id="about" className="about">
      <div
        ref={ref}
        className={visible ? "about-text visible" : "about-text"}
      >
        <Title text="The place you keep coming back to" />
        <p className="reveal" style={{ "--i": 1 } as CSSProperties}>
          In Italy, "il solito" is what you tell the waiter when you want the
          usual. That is how we got our name.
        </p>
        <p className="reveal" style={{ "--i": 2 } as CSSProperties}>
          We roll our pasta every morning, and it has won the Italian pasta
          championship. Our favorite prize is still seeing you come back.
        </p>
        <Link
          to="/our-story"
          className="about-cta reveal"
          style={{ "--i": 3 } as CSSProperties}
        >
          Read our story
        </Link>
      </div>
    </section>
  );
}
