import { Link } from "react-router";
import { getOrder } from "../order";
import type { MenuItem } from "../menu";
import "./Cart.css";

type CartProps = {
  cart: string[];
  onAdd: (name: string) => void;
  onRemove: (name: string) => void;
  onDelete: (name: string) => void;
  onClear: () => void;
  menu: MenuItem[];
};
export function Cart({
  cart,
  onAdd,
  onRemove,
  onDelete,
  onClear,
  menu,
}: CartProps) {
  const { count, items, total } = getOrder(cart, menu);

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
            <button
              type="button"
              className="cart-delete"
              aria-label={`Delete ${item.name}`}
              onClick={() => onDelete(item.name)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      {/* a key nova refaz o número, e a animação roda de novo */}
      <span key={cart.length} className="cart-count">{cart.length}</span>
      <p className="cart-total">
        Total <strong>R$ {total}</strong>
      </p>
      <button
        type="button"
        className="cart-clear"
        aria-label="Clear the whole order"
        onClick={onClear}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
        </svg>
      </button>
      <Link to="/order" className="cta cart-review">
        Review order
      </Link>
    </aside>
  );
}
