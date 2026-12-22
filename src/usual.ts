export function countOrders(orders: string[]) {
  const count: Record<string, number> = {};
  for (const order of orders) {
    if (count[order]) {
      count[order] += 1;
    } else {
      count[order] = 1;
    }
  }
  return count;
}

export function findUsual(order: string[]) {
  const count = countOrders(order);

  let usual = "";
  let highest = 0;

  for (const dish in count) {
    if (count[dish] > highest) {
      highest = count[dish];
      usual = dish;
    }
  }
  return usual;
}
