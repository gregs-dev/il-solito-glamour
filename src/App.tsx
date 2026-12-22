import { Navbar } from "./Components/Navbar";
import { Hero } from "./Components/Hero";
import { About } from "./Components/About";
import { Dishes } from "./Components/Dishes";
import { Usual } from "./Components/Usual";
import { Menu } from "./Components/Menu";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Dishes />
      <Usual />
      <Menu />
    </>
  );
}

export default App;
