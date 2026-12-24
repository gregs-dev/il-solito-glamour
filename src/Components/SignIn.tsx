import { useState } from "react";
import "./SignIn.css";

type SignInProps = {
  onSignIn: (name: string) => void;
};

export function SignIn({ onSignIn }: SignInProps) {
  const [name, setName] = useState("");

  return (
    <main className="signin">
      <form
        className="signin-card"
        onSubmit={(event) => {
          event.preventDefault();
          onSignIn(name.trim());
        }}
      >
        <h1>Welcome back</h1>
        <label htmlFor="name">What should we call you?</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="given-name"
        />
        <button type="submit" className="cta" disabled={name.trim() === ""}>
          Sign in
        </button>
      </form>
    </main>
  );
}
