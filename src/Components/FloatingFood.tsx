import { useRef } from "react";
import carbonara from "../assets/Carbonara.svg";
import cheese from "../assets/Cheese.svg";
import fork from "../assets/Fork.svg";
import pastaShapes from "../assets/PastaShapes.svg";
import pizza from "../assets/Pizza.svg";
import tomatoes from "../assets/Tomatoes.svg";
import { canMove, gsap, useGSAP } from "../motion";
import "./FloatingFood.css";

// left: lugar na largura (%). start: em que ponto da subida começa (0 a 1)
const foods = [
  { image: tomatoes, left: 3, size: 130, seconds: 26, start: 0.1 },
  { image: pizza, left: 14, size: 110, seconds: 32, start: 0.6 },
  { image: pastaShapes, left: 22, size: 120, seconds: 38, start: 0.3 },
  { image: cheese, left: 5, size: 100, seconds: 30, start: 0.8 },
  { image: carbonara, left: 88, size: 120, seconds: 28, start: 0.35 },
  { image: fork, left: 78, size: 120, seconds: 36, start: 0.85 },
  { image: tomatoes, left: 70, size: 100, seconds: 34, start: 0.55 },
  { image: pizza, left: 90, size: 100, seconds: 31, start: 0.75 },
];

// comidas que sobem devagar no fundo da tela
export function FloatingFood() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add(canMove, () => {
        gsap.utils.toArray<HTMLElement>(".food").forEach((food, index) => {
          const { seconds, start } = foods[index];
          const side = index % 2 === 0 ? 1 : -1;

          // a caixa tem a altura da tela, então 100% é sair por cima
          gsap
            .fromTo(
              food,
              { yPercent: 100 },
              { yPercent: -100, duration: seconds, ease: "none", repeat: -1 },
            )
            .progress(start);

          gsap.fromTo(
            food.firstElementChild,
            { rotation: -14 * side },
            {
              rotation: 14 * side,
              duration: seconds / 6,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="foods" aria-hidden="true">
      {foods.map((food, index) => (
        <div
          key={index}
          className="food"
          style={{ left: `${food.left}%`, width: food.size }}
        >
          <img src={food.image} alt="" style={{ top: `${food.start * 80}%` }} />
        </div>
      ))}
    </div>
  );
}
