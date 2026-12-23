import { Link } from "react-router";
import { getOrder } from "../order";
import { useEffect, useState } from "react";
import "./Order.css";

type OrderProps = {
  cart: string[];
};

export function Order({ cart }: OrderProps) {
  const { count, items, total } = getOrder(cart);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setTyped(typed + 1), 100);
    return () => clearTimeout(timer);
  }, [typed]);
  return (
    <main className="order">
      <div className="order-ticket">
        <h1>Your order</h1>

        <ul className="order-items">
          {items.map((item) => {
            const line = `${count[item.name]}x ${item.name}`;
            return (
              <li key={item.name}>
                <span>{line.slice(0, typed)}</span>
                <span>R$ {item.price * count[item.name]}</span>
              </li>
            );
          })}
        </ul>

        <p className="order-total">
          <span>Total</span>
          <span>R$ {total}</span>
        </p>

        <button type="button" className="cta">
          Send to the kitchen
        </button>
        <Link to="/" className="order-back">
          Back to the menu
        </Link>
      </div>
    </main>
  );
}
