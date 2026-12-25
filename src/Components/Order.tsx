import { Link } from "react-router";
import { getOrder } from "../order";
import { useEffect, useState } from "react";
import type { MenuItem } from "../menu";
import "./Order.css";

export type OrderProps = {
  cart: string[];
  onSend: () => Promise<boolean>;
  user: string;
  menu: MenuItem[];
};

export function Order({ cart, onSend, user, menu }: OrderProps) {
  const { count, items, total } = getOrder(cart, menu);
  const [typed, setTyped] = useState(0);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const lines = items.map((item) => `${count[item.name]}x ${item.name}`);
  const size = lines.join("").length;
  const done = typed >= size;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTyped(typed + 1), 50);
    return () => clearTimeout(timer);
  }, [typed, done]);

  async function send() {
    const ok = await onSend();
    if (ok) {
      setSent(true);
    } else {
      setFailed(true);
    }
  }

  if (sent) {
    return (
      <main className="order">
        <div className="order-ticket">
          <h1>Order sent!</h1>
          <p className="order-message">The kitchen is already on it.</p>
          <Link to="/" className="order-back">
            Back to the menu
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="order">
        <div className="order-ticket">
          <h1>Your order is empty</h1>
          <p className="order-message">Pick something from the menu first.</p>
          <Link to="/" className="order-back">
            Back to the menu
          </Link>
        </div>
      </main>
    );
  }

  if (menu.length === 0) {
    return (
      <main className="order">
        <div className="order-ticket">
          <h1>One moment</h1>
          <p className="order-message">We are getting the menu.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="order">
      <div className="order-ticket">
        <h1>Your order</h1>

        <ul className="order-items">
          {items.map((item, index) => {
            const line = `${count[item.name]}x ${item.name}`;
            const start = lines.slice(0, index).join("").length;
            const text = line.slice(0, Math.max(0, typed - start));

            return (
              <li key={item.name}>
                <span>{text}</span>

                <span className={text === line ? "" : "order-hidden"}>
                  R$ {item.price * count[item.name]}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="order-total">
          <span>Total</span>
          <span className={done ? "" : "order-hidden"}>R$ {total}</span>
        </p>

        {failed && (
          <p className="order-message">
            We could not send your order. Please try again.
          </p>
        )}

        {user === "" ? (
          <Link to="/sign-in" className="cta">
            Sign in to send
          </Link>
        ) : (
          <button
            type="button"
            className="cta"
            disabled={!done}
            onClick={() => send()}
          >
            Send to the kitchen
          </button>
        )}
        <Link to="/" className="order-back">
          Back to the menu
        </Link>
      </div>
    </main>
  );
}
