import { menu } from "./menu";
import { countOrders } from "./usual";

export function getOrder(cart: string[]) {
  const count = countOrders(cart);
  const items = menu.filter((item) => count[item.name]);

  let total = 0;
  for (const item of items) {
    total += item.price * count[item.name];
  }

  return { count, items, total };
}
