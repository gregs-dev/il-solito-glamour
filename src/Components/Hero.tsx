import { useRef } from "react";
import { Link } from "react-router";
import plate from "../assets/Plate.png";
import { canMove, gsap, useGSAP } from "../motion";
import "./Hero.css";

// quanto cada letra anda (px) e gira (graus) durante o scroll
const moves = [
  { y: 90, turn: -10 },
  { y: 30, turn: 8 },
  { y: 55, turn: 6 },
  { y: 15, turn: -7 },
  { y: 70, turn: 9 },
];

type LettersProps = {
  text: string;
  line: "up" | "down";
};

// separa a palavra em letras, para cada uma se mexer sozinha
function Letters({ text, line }: LettersProps) {
  return [...text].map((letter, index) => (
    <span key={index} className={`hero-letter hero-${line}`}>
      {letter}
    </span>
  ));
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add(canMove, () => {
        const small = window.innerWidth <= 640;
        const reach = small ? 0.2 : 0.8;

        // entrada: as letras sobem, e o balão aparece
        gsap.from(".hero-letter", {
          yPercent: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.04,
        });
        gsap.from(".hero-bubble", {
          opacity: 0,
          duration: 0.5,
          delay: 0.9,
        });

        // vibração: um tremor passa de letra em letra, e depois uma pausa
        const quiver = gsap.to(".hero-letter", {
          keyframes: { skewX: [0, 7, -5, 3, -1, 0] },
          duration: 0.7,
          delay: 1.6,
          stagger: { each: 0.06, repeat: -1, repeatDelay: 5 },
        });
        const float = gsap.to(".hero-dish", {
          yPercent: -2.5,
          duration: 3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        // scroll: a linha de cima sobe e a de baixo desce, sem se cruzar
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top+=104",
            end: "bottom top",
            scrub: 0.5,
            // fora da tela, o hero descansa
            onToggle: ({ isActive, progress }) => {
              const away = !isActive && progress === 1;
              quiver.paused(away);
              float.paused(away);
            },
          },
        });
        scroll
          .to(
            ".hero-up",
            {
              y: (index) => -moves[index % moves.length].y * reach,
              rotation: (index) => moves[index % moves.length].turn * reach,
            },
            0,
          )
          .to(
            ".hero-down",
            {
              y: (index) => moves[index % moves.length].y * reach,
              rotation: (index) => moves[index % moves.length].turn * reach,
            },
            0,
          )
          .to(".hero-dish", { rotation: 70 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="hero">
      <h1 className="hero-title" aria-label="The usual made fresh.">
        <span className="hero-left" aria-hidden="true">
          <Letters text="The" line="up" />
          <br />
          <Letters text="usual" line="down" />
        </span>
        <span className="hero-dish">
          <img src={plate} alt="" className="hero-plate" />
        </span>
        <span className="hero-right" aria-hidden="true">
          <Letters text="made" line="up" />
          <br />
          <Letters text="fresh." line="down" />
        </span>
      </h1>
      <p className="hero-subtitle">
        Everyday Italian food for people who already know what they want.
      </p>

      <Link to="/#menu" className="hero-bubble">
        Show me the menu
      </Link>
    </section>
  );
}
