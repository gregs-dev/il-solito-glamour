import express from "express";

const app = express();

app.get("/", (request, response) => {
  response.send("The kitchen is open");
});

app.get("/hour", (request, response) => {
  response.json({ open: "18:00", closes: "22:30" });
});
app.get("/address", (request, response) => {
  response.json({ street: "Avenida 32", city: "São Paulo" });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
