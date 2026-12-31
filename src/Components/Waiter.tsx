import { Link } from "react-router";
import { useState } from "react";
import "./Waiter.css";

export type CartWaiter = {
  onAdd: (name: string) => void;
  cart: string[];
};

export function Waiter({ onAdd, cart }: CartWaiter) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [answer, setAnswer] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [dishes, setDishes] = useState<string[]>([]);

  async function submit() {
    if (waiting) return;
    try {
      setWaiting(true);
      setError("");
      setAnswer("");
      setDishes([]);
      const response = await fetch("/api/waiter", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ message: message.trim() }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error);

        return;
      }
      setAnswer(data.answer);
      setDishes(data.dishes);
    } catch {
      setError("We could not reach the waiter. Please try again.");
    } finally {
      setWaiting(false);
    }
  }

  return (
    <main className="waiter">
      <form
        className="waiter-card"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <h1 className="waiter-title">Ask the waiter</h1>
        <label className="waiter-label" htmlFor="message">
          How can we help you?
        </label>
        <input
          className="waiter-input"
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />

        <button
          type="submit"
          className="cta waiter-send"
          disabled={message.trim() === "" || waiting}
        >
          {waiting ? "Thinking" : "Send"}
        </button>

        {error && <p className="waiter-error">{error}</p>}
        {answer && <p className="waiter-answer">{answer}</p>}
        {dishes.map((name) => (
          <button
            key={name}
            type="button"
            className="waiter-dish"
            onClick={() => onAdd(name)}
          >
            {cart.includes(name) ? `${name} is in your cart` : `Add ${name}`}
          </button>
        ))}

        {cart.length > 0 && (
          <Link to="/order" className="waiter-order">
            Review order
          </Link>
        )}
      </form>
    </main>
  );
}
