# Il Solito

An ordering app for a small Italian restaurant, with an AI waiter that remembers what you like.

In Italy, _il solito_ is what you tell the waiter when you want the usual. That is the idea behind the project: the more you order, the better the restaurant knows you.

**Live:** https://il-solito-glamour.vercel.app (the first visit can take a minute, while the free server wakes up)

![Home page](docs/home.jpg)

## What it does

- **Menu and cart:** filter by category, change quantities, and keep the cart after closing the page.
- **Accounts:** sign up, sign in, and see only your own orders.
- **The usual:** the home page shows the dish you order most, ready to order again.
- **AI waiter:** ask for a suggestion in your own words and add the dish to the cart with one click.
- **Order ticket:** review everything, send it, and watch the ticket land on the kitchen rail.
- **Motion:** page transitions, scroll effects and animated letters, all turned off for people who prefer reduced motion.

| The waiter                       | The kitchen                   |
| -------------------------------- | ----------------------------- |
| ![AI waiter](docs/waiter.jpg) | ![Order sent](docs/order.jpg) |

## How the AI waiter works

1. The server checks who is signed in and loads their past orders from the database.
2. It builds a prompt with the menu, the past orders and the rules of the restaurant.
3. The model answers in JSON: what to say and which dishes it suggested.
4. The server removes any dish that is not on the menu, so an invented dish never becomes a button.
5. If the model fails or takes more than 20 seconds, the customer gets a friendly message and can still order from the menu.

Prices never come from the AI. The server always calculates the total from its own menu.

## Built with

- **Front end:** React, TypeScript, Vite, React Router, GSAP
- **Back end:** Node.js, Express, SQLite (`node:sqlite`)
- **AI:** Gemini API

## Running it

You need [Node.js](https://nodejs.org) 24 and a Gemini API key.

**1. Install**

```bash
git clone https://github.com/gregs-dev/il-solito-glamour.git
cd il-solito-glamour
npm install
cd server
npm install
```

**2. Add your key** in a new file called `server/.env`:

```
GEMINI_API_KEY=your-key-here
```

**3. Start the server** from the `server` folder:

```bash
npm run dev
```

**4. Start the site** in another terminal, from the project folder:

```bash
npm run dev
```

Open http://localhost:5173. The database is created the first time the server runs.

## Project structure

```
src/                  the site
  Components/         pages and sections, each with its own CSS
  App.tsx             routes, cart and signed-in user
  motion.ts           GSAP setup shared by the animations
server/src/           the API
  server.ts           routes
  waiter.ts           the waiter prompt and the dish filter
  ai.ts               the call to the model
  database.ts         tables
  session.ts          sign-in sessions
  password.ts         password hashing
```

## Security

- Passwords are stored as salted scrypt hashes.
- The session cookie is `httpOnly`, so scripts on the page cannot read it.
- Orders are always filtered by the signed-in user.
- The API key stays on the server and out of the repository.

## What I learned

This was my study project for TypeScript, React, back end and AI. The biggest lesson was not to trust the model blindly: it writes the conversation, but the server decides what is real.

## Next steps

- Keep accounts and orders in a permanent database
- Measure how often the waiter gets it right, and how much each answer costs
- Add a sommelier that uses embeddings to pair wine and food
