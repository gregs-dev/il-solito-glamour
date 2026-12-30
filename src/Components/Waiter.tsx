import { useState } from "react";
import "./Waiter.css";

export function Waiter() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [answer, setAnswer] = useState("");
  const [waiting, setWaiting] = useState(false);

  async function submit() {
    if (waiting) return;
    try {
      setWaiting(true);
      setError("");
      setAnswer("");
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
      </form>
    </main>
  );
}
