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
  return (
    <section id="dishes" className="dishes">
      <h2>Four ways to beat hunger</h2>
      <div className="dishes-list">
        {dishTypes.map((dish) => (
          <article key={dish.name} className="dish">
            <div className="dish-photo">
              <img src={dish.image} alt="" />
            </div>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
