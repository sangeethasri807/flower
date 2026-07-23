import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import AtomicHabits from "./pages/books/AtomicHabits";
import TheAlchemist from "./pages/books/TheAlchemist";
import RichDadPoorDad from "./pages/books/RichDadPoorDad";
import Ikigai from "./pages/books/Ikigai";
import WingsOfFire from "./pages/books/WingsOfFire";
import ThinkAndGrowRich from "./pages/books/ThinkAndGrowRich";

import JamesClear from "./pages/authors/JamesClear";
import PauloCoelho from "./pages/authors/PauloCoelho";
import RobertKiyosaki from "./pages/authors/RobertKiyosaki";
import HectorGarcia from "./pages/authors/HectorGarcia";
import APJAbdulKalam from "./pages/authors/APJAbdulKalam";
import NapoleonHill from "./pages/authors/NapoleonHill";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Books */}
      <Route path="/books" element={<Books />} />
      <Route path="/books/atomic-habits" element={<AtomicHabits />} />
      <Route path="/books/the-alchemist" element={<TheAlchemist />} />
      <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
      <Route path="/books/ikigai" element={<Ikigai />} />
      <Route path="/books/wings-of-fire" element={<WingsOfFire />} />
      <Route path="/books/think-and-grow-rich" element={<ThinkAndGrowRich />} />

      {/* Authors */}
      <Route path="/authors" element={<Authors />} />
      <Route path="/authors/james-clear" element={<JamesClear />} />
      <Route path="/authors/paulo-coelho" element={<PauloCoelho />} />
      <Route path="/authors/robert-kiyosaki" element={<RobertKiyosaki />} />
      <Route path="/authors/hector-garcia" element={<HectorGarcia />} />
      <Route path="/authors/apj-abdul-kalam" element={<APJAbdulKalam />} />
      <Route path="/authors/napoleon-hill" element={<NapoleonHill />} />

      {/* About */}
      <Route path="/about" element={<About />} />

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
