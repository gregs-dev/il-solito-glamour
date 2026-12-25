import express from "express";
import { menu } from "./menu.ts";

const app = express();
app.use(express.json());

app.get("/", (request, response) => {
  response.send("The kitchen is open");
});

type Order = {
  id: number;
  items: string[];
  total: number;
};

const orders: Order[] = [];

app.get("/hours", (request, response) => {
  response.json({ opens: "18:00", closes: "22:30" });
});
app.get("/address", (request, response) => {
  response.json({ street: "Avenida 32", city: "São Paulo" });
});

app.get("/menu", (request, response) => {
  response.json(menu);
});

app.get("/menu/:category", (request, response) => {
  const category = menu.filter(
    (item) => item.category === request.params.category,
  );

  if (category.length === 0) {
    response.status(404).json({ error: "category not found" });
    return;
  }

  response.json(category);
});

app.post("/orders", (request, response) => {
  const items: string[] = request.body.items;
  let total = 0;

  for (const name of items) {
    const dish = menu.find((item) => item.name === name);

    if (!dish) {
      response.status(400).json({ error: `${name} is not on the menu` });
      return;
    }

    total += dish.price;
  }

  const order = { id: orders.length + 1, items, total };
  orders.push(order);
  response.status(201).json(order);
});

app.get("/orders", (request, response) => {
  response.json(orders);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
