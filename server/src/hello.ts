import { askWaiter } from "./waiter.ts";

const answer = await askWaiter("I want a pizza without meat", [
  "Margherita",
  "Margherita",
  "Espresso",
]);
console.log(answer);
