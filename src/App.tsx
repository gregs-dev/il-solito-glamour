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
import { Story } from "./Components/Story";
import { Waiter } from "./Components/Waiter";
import { Curtain } from "./Components/Curtain";
import { gsap, ScrollTrigger } from "./motion";
import type { MenuItem } from "./menu";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  // a página na tela: só muda quando a cortina termina de fechar
  const [shown, setShown] = useState(location);
  const [cart, setCart] = useState<string[]>(() => load("cart", []));
  const [user, setUser] = useState("");
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [menuFailed, setMenuFailed] = useState(false);
  const [pastOrder, setPastOrder] = useState<string[]>([]);

  useEffect(() => {
    loadMenu();
  }, []);

  useEffect(() => {
    fetch("/api/me")
      .then((response) => response.json())
      .then((data) => {
        setUser(data.name);
        loadOrders();
      });
  }, []);
  useEffect(() => {
    save("cart", cart);
  }, [cart]);

  useEffect(() => {
    if (shown.hash === "") {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    document
      .querySelector(shown.hash)
      ?.scrollIntoView({ behavior: "instant" });
    window.history.replaceState(window.history.state, "", "/");
  }, [shown]);

  // quando a altura da página muda, o GSAP mede as posições de novo
  useEffect(() => {
    const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh());
    const observer = new ResizeObserver(() => refresh.restart(true));
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      refresh.kill();
    };
  }, []);

  async function loadMenu() {
    setMenuFailed(false);
    try {
      const response = await fetch("/api/menu");
      if (!response.ok) throw new Error(`Menu answered ${response.status}`);
      setMenu(await response.json());
    } catch {
      setMenuFailed(true);
    }
  }

  async function loadOrders() {
    const response = await fetch("/api/orders");
    if (!response.ok) return;

    const orders: { items: string[] }[] = await response.json();
    setPastOrder(orders.flatMap((order) => order.items));
  }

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

  async function sendOrder() {
    const response = await fetch("/api/orders", {
      method: "post",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ items: cart }),
    });

    if (!response.ok) return false;

    setPastOrder([...pastOrder, ...cart]);
    clearCart();
    return true;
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
    loadOrders();

    navigate(cart.length > 0 ? "/order" : "/#theusual");
  }

  async function signOut() {
    await fetch("/api/sign-out", { method: "POST" });
    setUser("");
    setPastOrder([]);
    navigate("/#theusual");
  }

  return (
    <>
      <Navbar user={user} onSignOut={signOut} />
      <Curtain location={location} onCovered={setShown} />
      <Routes location={shown}>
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
                menu={menu}
              />
              <Menu
                menu={menu}
                onAdd={addToCart}
                failed={menuFailed}
                onRetry={loadMenu}
              />
              <Footer />
              <Cart
                cart={cart}
                onAdd={addToCart}
                onRemove={removeFromCart}
                onDelete={deleteFromCart}
                onClear={clearCart}
                menu={menu}
              />
            </>
          }
        />
        <Route
          path="/order"
          element={
            <Order cart={cart} onSend={sendOrder} user={user} menu={menu} />
          }
        />
        <Route
          path="/waiter"
          element={<Waiter onAdd={addToCart} cart={cart} />}
        />
        <Route path="/our-story" element={<Story />} />

        <Route path="/sign-in" element={<SignIn onSignIn={signIn} />} />
      </Routes>
    </>
  );
}

export default App;
