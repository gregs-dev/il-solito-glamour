import { useEffect, useState } from "react";
import { Navbar } from "./Components/Navbar";
import { Hero } from "./Components/Hero";
import { About } from "./Components/About";
import { Dishes } from "./Components/Dishes";
import { Usual } from "./Components/Usual";
import { Menu } from "./Components/Menu";
import { Cart } from "./Components/Cart";
import { Footer } from "./Components/Footer";
import { Route, Routes, useNavigate, useLocation } from "react-router";
import { Order } from "./Components/Order";
import { SignIn } from "./Components/SignIn";
import { save, load } from "./storage";

const firstOrders = [
  "Tiramisù",
  "Spaghetti alla Carbonara",
  "Spaghetti alla Carbonara",
  "Espresso",
  "Spaghetti alla Carbonara",
];

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState<string[]>(() => load("cart", []));
  const [pastOrder, setPastOrder] = useState<string[]>(() =>
    load("pastOrder", firstOrders),
  );
  const [user, setUser] = useState(() => localStorage.getItem("user") ?? "");
  useEffect(() => {
    save("cart", cart);
    save("pastOrder", pastOrder);
    localStorage.setItem("user", user);
  }, [cart, pastOrder, user]);

  useEffect(() => {
    if (location.hash === "") return;
    document.querySelector(location.hash)?.scrollIntoView();
  }, [location]);

  function addToCart(name: string) {
    setCart([...cart, name]);
  }

  function removeFromCart(name: string) {
    const position = cart.indexOf(name);
    setCart(cart.filter((_, index) => index !== position));
  }

  function deleteFromCart(name: string) {
    setCart(cart.filter((item) => item !== name));
  }

  function clearCart() {
    setCart([]);
  }

  function sendOrder() {
    setPastOrder([...pastOrder, ...cart]);
    clearCart();
  }

  function editUsual(name: string) {
    if (cart.includes(name)) {
      setCart(cart.filter((item) => item !== name));
      return;
    }
    addToCart(name);
  }

  function orderUsual(name: string) {
    if (!cart.includes(name)) {
      addToCart(name);
    }
    navigate("/order");
  }

  function signIn(name: string) {
    setUser(name);
    navigate("/#theusual");
  }

  function signOut() {
    setUser("");
    navigate("/#menu");
  }

  return (
    <>
      <Navbar user={user} onSignOut={signOut} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Dishes />
              <Usual
                cart={cart}
                pastOrder={pastOrder}
                onEdit={editUsual}
                onOrder={orderUsual}
                user={user}
              />
              <Menu onAdd={addToCart} />
              <Footer />
              <Cart
                cart={cart}
                onAdd={addToCart}
                onRemove={removeFromCart}
                onDelete={deleteFromCart}
                onClear={clearCart}
              />
            </>
          }
        />
        <Route
          path="/order"
          element={<Order cart={cart} onSend={sendOrder} />}
        />
        <Route path="/sign-in" element={<SignIn onSignIn={signIn} />} />
      </Routes>
    </>
  );
}

export default App;
