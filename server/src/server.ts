import express from "express";
import { menu } from "./menu.ts";

const app = express();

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

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
