import { useRef } from "react";
import { canMove, gsap, useGSAP } from "../motion";
import { Title } from "./Title";
import Pizza from "../assets/Pizza.png";
import Spaghetti from "../assets/Spaghetti.png";
import Dessert from "../assets/Dessert.png";
import Drink from "../assets/Drink.png";
import "./Dishes.css";

type DishType = {
  name: string;
  description: string;
  image: string;
};

const dishTypes: DishType[] = [
  {
    name: "Pasta",
    description: "Fresh, cut by hand and served with house-made sauce.",
    image: Spaghetti,
  },
  {
    name: "Pizza",
    description: "Slow-risen dough, baked until the crust blisters.",
    image: Pizza,
  },
  {
    name: "Dessert",
    description: "Tiramisù, panna cotta and cannoli to end on a sweet note.",
    image: Dessert,
  },
  {
    name: "Drink",
    description: "From a quick espresso to a glass of house wine.",
    image: Drink,
  },
];

export function Dishes() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add(canMove, () => {
        gsap.utils.toArray<HTMLElement>(".dish").forEach((dish, index) => {
          gsap.from(dish, {
            y: 80,
            opacity: 0,
            duration: 0.8,
            delay: (index % 4) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: dish, start: "top 92%" },
          });

          // o prato rola até o lugar junto com o scroll
          gsap.from(dish.querySelector(".dish-photo"), {
            rotation: -120,
            ease: "none",
            scrollTrigger: {
              trigger: dish,
              start: "top bottom",
              end: "top 35%",
              scrub: 0.6,
            },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="dishes"
      className="dishes"
    >
      <Title text="Four ways to beat hunger" />
      <div className="dishes-list">
        {dishTypes.map((dish) => (
          <article key={dish.name} className="dish">
            <div className="dish-photo">
              <img src={dish.image} alt="" loading="lazy" />
            </div>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
