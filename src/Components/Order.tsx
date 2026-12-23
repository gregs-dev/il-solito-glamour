import { Link } from "react-router";

type OrderProps = {
  cart: string[];
};

export function Order({ cart }: OrderProps) {
  return (
    <main className="order">
      <h1>Your order</h1>
      <p>{cart.join(", ")}</p>
      <Link to="/">Back to menu</Link>{" "}
    </main>
  );
}
