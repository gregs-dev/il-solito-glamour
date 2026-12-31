import { useRef } from "react";
import { Link } from "react-router";
import { canMove, gsap, SplitText, useGSAP } from "../motion";
import { FloatingFood } from "./FloatingFood";
import { Title } from "./Title";
import "./Story.css";
import tomatoes from "../assets/Tomatoes.svg";
import pizza from "../assets/Pizza.svg";
import pastaShapes from "../assets/PastaShapes.svg";
import carbonara from "../assets/Carbonara.svg";
import cheese from "../assets/Cheese.svg";
import line from "../assets/Line.svg";
import fork from "../assets/Fork.svg";

const chapters = [
  {
    title: "One small room",
    color: "green",
    art: tomatoes,
    text: [
      "In 1990 we rented one small room. It had a single stove, a few borrowed chairs and a window that never closed properly.",
      "We cooked, served, washed the dishes and counted the coins at the end of the night. Some nights there was nothing to count.",
    ],
  },
  {
    title: "One big dream",
    color: "white",
    art: pizza,
    text: [
      "We wanted everyone to taste Italy without leaving the neighborhood. Not the Italy of postcards, the one of Sunday lunch, when nobody wants to leave the table.",
    ],
  },
  {
    title: "A thousand tries",
    color: "dark",
    art: pastaShapes,
    text: [
      "It was hard. We took course after course and practiced until our hands knew the dough by touch.",
      "We tested sauces at two in the morning. Too much salt, too little time, pasta that fell apart. We threw away more dishes than we served.",
      "Then we got up and tried again.",
    ],
  },
  {
    title: "The plate that worked",
    color: "white",
    art: carbonara,
    text: [
      "One day a customer finished his carbonara, wiped the plate with bread and said nothing. He came back the next day, and the day after that.",
      'By the end of the week he stopped opening the menu. He just said "il solito", the usual. That became our name.',
    ],
  },
  {
    title: "The prize",
    color: "red",
    art: cheese,
    text: [
      "Years later we took that same recipe to the Italian pasta championship, next to chefs we had only seen in books.",
      "We won. We called home, we cried a little, and the next morning we were back at the stove, because lunch starts at noon.",
    ],
  },
  {
    title: "The line outside",
    color: "white",
    art: line,
    text: [
      "The next week there was a line around the corner. We ran out of pasta before two in the afternoon and had to apologize to half the street.",
      "We found a bigger room, but we kept the old stove. The regulars kept their tables too. Nobody had to ask which one.",
    ],
  },
  {
    title: "Your usual",
    color: "green",
    art: fork,
    text: [
      "The room is bigger now and the window closes. The pasta is still rolled by hand every morning.",
      "What we like most has not changed either: seeing you walk in and already knowing what you want.",
    ],
  },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add(canMove, () => {
        const split = SplitText.create(".chapter-text p", {
          type: "words",
          tag: "span",
          aria: "none",
        });

        // a barra enche conforme a história avança
        gsap.from(".story-progress", {
          scaleX: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });

        gsap.utils.toArray<HTMLElement>(".chapter").forEach((chapter, index) => {
          const side = index % 2 === 0 ? -1 : 1;
          const text = chapter.querySelector(".chapter-text")!;

          // o texto acende palavra por palavra
          gsap.from(
            split.words.filter((word) => text.contains(word)),
            {
              opacity: 0.2,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: {
                trigger: text,
                start: "top 85%",
                end: "clamp(bottom 55%)",
                scrub: 0.4,
              },
            },
          );

          // o desenho entra pelo lado, girando
          gsap.from(chapter.querySelector(".chapter-art"), {
            x: 160 * side,
            rotation: 40 * side,
            scale: 0.6,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: chapter,
              start: "top 85%",
              end: "clamp(top 25%)",
              scrub: 0.6,
            },
          });
        });

        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <main ref={ref} className="story">
      <div className="story-progress" aria-hidden="true" />
      <header className="story-intro">
        <FloatingFood />
        <Title as="h1" text="It started in 1990, in one small room" />
      </header>
      {chapters.map((chapter) => (
        <section
          key={chapter.title}
          className={`chapter chapter-${chapter.color}`}
        >
          <Title text={chapter.title} />

          <div className="chapter-text">
            {chapter.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <img src={chapter.art} alt="" className="chapter-art" />
        </section>
      ))}
      <div className="story-end">
        <Link to="/#menu" className="cta">
          See the menu
        </Link>
      </div>
    </main>
  );
}
