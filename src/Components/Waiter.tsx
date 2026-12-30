import { useState } from "react";

export function Waiter() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [answer, setAnswer] = useState("");
  const [waiting, setWaiting] = useState(false);

  async function submit() {
    if (waiting) return;

    setWaiting(true);
    setError("");
    setAnswer("");
    const response = await fetch("/api/waiter", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ message: message.trim() }),
    });
    const data = await response.json();
    setWaiting(false);

    if (!response.ok) {
      setError(data.error);

      return;
    }
    setAnswer(data.answer);
  }

  return (
    <main>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <h1>Ask the waiter</h1>
        <label htmlFor="message">How can we help you?</label>
        <input
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />

        <button type="submit" disabled={message.trim() === "" || waiting}>
          {waiting ? "Thinking" : "Send"}
        </button>

        {error && <p className="waiter-error">{error}</p>}
        {answer && <p>{answer}</p>}
      </form>
    </main>
  );
}
