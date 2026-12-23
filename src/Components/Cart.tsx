import { Link } from "react-router";
import { getOrder } from "../order";
import "./Cart.css";

type CartProps = {
  cart: string[];
  onAdd: (name: string) => void;
  onRemove: (name: string) => void;
};
export function Cart({ cart, onAdd, onRemove }: CartProps) {
  const { count, items, total } = getOrder(cart);

  return (
    <aside
      className={cart.length > 0 ? "cart cart-open" : "cart"}
      aria-label="Your order"
    >
      <ul className="cart-items">
        {items.map((item) => (
          <li key={item.name}>
            <span>{item.name}</span>
            <button
              type="button"
              aria-label={`Remove one ${item.name}`}
              onClick={() => onRemove(item.name)}
            >
              −
            </button>
            <strong>{count[item.name]}</strong>
            <button
              type="button"
              aria-label={`Add one ${item.name}`}
              onClick={() => onAdd(item.name)}
            >
              +
            </button>
          </li>
        ))}
      </ul>
      <span className="cart-count">{cart.length}</span>
      <p className="cart-total">
        Total <strong>R$ {total}</strong>
      </p>
      <Link to="/order" className="cta cart-review">
        Review order
      </Link>
    </aside>
  );
}
