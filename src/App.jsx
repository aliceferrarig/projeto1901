import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Destaques from "./Components/Destaques";
import Pageprodutos from "./Components/Pageprodutos";
import Avaliacoes from "./Components/Avaliacoes";
import Historiamissao from "./Components/Historiamissao";
import Ondeestamos from "./Components/Ondeestamos";
import Faleconosco from "./Components/Faleconosco";
import Footer from "./Components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/destaques" element={<Destaques />} />
        <Route path="/pageprodutos" element={<Pageprodutos />} />
        <Route path="/avaliacoes" element={<Avaliacoes />} />
        <Route path="/historiamissao" element={<Historiamissao />} />
        <Route path="/ondeestamos" element={<Ondeestamos />} />
        <Route path="/faleconosco" element={<Faleconosco />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
