import { menu } from "../menu";

import { countOrders } from "../usual";
import "./Cart.css";

type CartProps = {
  cart: string[];
};

export function Cart({ cart }: CartProps) {
  const count = countOrders(cart);

  const items = menu.filter((item) => count[item.name]);

  let total = 0;
  for (const item of items) {
    total += item.price * count[item.name];
  }
  if (cart.length === 0) return null;

  return (
    <aside className="cart" aria-label="Your order">
      <span className="cart-count">{cart.length}</span>
      <p className="cart-total">
        Total <strong>R$ {total}</strong>
      </p>
      <a href="/order" className="cta cart-review">
        Review order
      </a>
    </aside>
  );
}
