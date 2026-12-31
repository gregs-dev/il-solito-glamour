import { useState } from "react";
import { FloatingFood } from "./FloatingFood";
import { Title } from "./Title";
import "./SignIn.css";

type SignInProps = {
  onSignIn: (name: string) => void;
};

export function SignIn({ onSignIn }: SignInProps) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    const response = await fetch(creating ? "/api/users" : "/api/sign-in", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ name: name.trim(), password }),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
      return;
    }
    onSignIn(data.name);
  }

  return (
    <main className="signin">
      <FloatingFood />
      <form
        className="signin-card"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {/* a key nova refaz o título, e as letras entram de novo */}
        <Title
          key={String(creating)}
          as="h1"
          text={creating ? "Create your account" : "Welcome back"}
        />
        <label htmlFor="name">What should we call you?</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="given-name"
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error && <p className="signin-error">{error}</p>}
        <button
          type="submit"
          className="cta"
          disabled={name.trim() === "" || password === ""}
        >
          {creating ? "Create account" : "Sign in"}
        </button>
        <button
          type="button"
          className="signin-switch"
          onClick={() => {
            setCreating(!creating);
            setError("");
          }}
        >
          {creating ? "I already have an account" : "I am new here"}
        </button>
      </form>
    </main>
  );
}
