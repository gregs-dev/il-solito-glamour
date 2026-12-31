import express from "express";
import { menu } from "./menu.ts";
import { database } from "./database.ts";
import { checkPassword, hashPassword } from "./password.ts";
import { findSession, startSession } from "./session.ts";
import cookieParser from "cookie-parser";
import { askWaiter } from "./waiter.ts";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get("/", (request, response) => {
  response.send("The kitchen is open");
});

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
  const session = findSession(request);

  if (!session) {
    response.status(401).json({ error: "Sign in to send your order" });
    return;
  }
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

  const result = database
    .prepare("INSERT INTO orders (user_id,items,total) VALUES(?,?,?)")
    .run(session.user_id, JSON.stringify(items), total);
  response.status(201).json({ id: result.lastInsertRowid, items, total });
});

app.get("/orders", (request, response) => {
  const session = findSession(request);
  if (!session) {
    response.status(401).json({ error: "Sign in to see your orders" });
    return;
  }
  const rows = database
    .prepare("SELECT * FROM orders WHERE user_id = ?")
    .all(session.user_id);

  const orders = rows.map((row) => ({
    ...row,
    items: JSON.parse(String(row.items)),
  }));
  response.json(orders);
});

app.get("/orders/:id", (request, response) => {
  const session = findSession(request);

  if (!session) {
    response.status(401).json({ error: "Sign in to see your orders" });
    return;
  }

  const order = database
    .prepare("SELECT * FROM orders WHERE id =? and user_id = ? ")
    .get(request.params.id, session.user_id);

  if (!order) {
    response.status(404).json({ error: "Order not found" });
    return;
  }
  response.json(order);
});

app.post("/users", (request, response) => {
  const { name, password } = request.body;

  if (!name || !password) {
    response.status(400).json({ error: "Name and password are required" });
    return;
  }

  if (name.length < 5) {
    response.status(400).json({ error: "Name needs at least 5 characters" });
    return;
  }

  if (password.length < 8) {
    response
      .status(400)
      .json({ error: "Password needs at least 8 characters" });
    return;
  }

  const taken = database
    .prepare("SELECT * FROM users WHERE name = ?")
    .get(name);

  if (taken) {
    response.status(409).json({ error: "This name is already taken" });
    return;
  }
  const result = database
    .prepare("INSERT INTO users (name, password) VALUES (?, ?)")
    .run(name, hashPassword(password));
  startSession(response, Number(result.lastInsertRowid));
  response.status(201).json({ id: result.lastInsertRowid, name });
});

app.post("/sign-in", (request, response) => {
  const { name, password } = request.body;

  if (!name || !password) {
    response.status(400).json({ error: "Name and password are required" });
    return;
  }

  const user = database.prepare("SELECT * FROM users WHERE name = ?").get(name);

  if (!user || !checkPassword(password, String(user.password))) {
    response.status(401).json({ error: "Wrong name or password" });
    return;
  }
  startSession(response, Number(user.id));
  response.json({ id: user.id, name: user.name });
});

app.post("/sign-out", (request, response) => {
  database
    .prepare("DELETE FROM sessions WHERE token = ?")
    .run(String(request.cookies.session));

  response.clearCookie("session");
  response.json({ ok: true });
});

app.get("/me", (request, response) => {
  const session = findSession(request);

  if (!session) {
    response.json({ name: "" });
    return;
  }

  const user = database
    .prepare("SELECT id, name FROM users WHERE id = ?")
    .get(session.user_id);
  response.json(user);
});

app.post("/waiter", async (request, response) => {
  const session = findSession(request);

  if (!session) {
    response.status(401).json({ error: "Sign in to see answer from AI" });
    return;
  }
  const { message } = request.body;

  if (!message || message.length > 300) {
    response
      .status(400)
      .json({ error: "Write a message with up to 300 characters" });
    return;
  }

  const rows = database
    .prepare("SELECT * FROM orders WHERE user_id = ?")
    .all(session.user_id);

  const orders = rows.map((row) => ({
    ...row,
    items: JSON.parse(String(row.items)),
  }));
  const pastDishes = orders.flatMap((order) => order.items);

  try {
    const responseUser = await askWaiter(message, pastDishes);

    response.json(responseUser);
  } catch (error) {
    // o cliente vê uma mensagem gentil, e o motivo real fica no log
    console.error("Waiter failed:", error);
    response.status(503).json({
      error: `Our waiter is busy right now. You can still order from the menu.`,
    });
  }
});

// na internet, o serviço escolhe a porta; no computador, é a 3000
const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
