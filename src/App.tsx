import { useState } from "react";
import { Navbar } from "./Components/Navbar";
import { Hero } from "./Components/Hero";
import { About } from "./Components/About";
import { Dishes } from "./Components/Dishes";
import { Usual } from "./Components/Usual";
import { Menu } from "./Components/Menu";
import { Cart } from "./Components/Cart";

function App() {
  const [cart, setCart] = useState<string[]>([]);
  function addToCart(name: string) {
    setCart([...cart, name]);
  }
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Dishes />
      <Usual />
      <Menu onAdd={addToCart} />
      <Cart cart={cart} />
    </>
  );
}

export default App;
