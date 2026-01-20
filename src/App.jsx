import Header from './Components/Header.jsx'
import "../src/CSS/global.css"
import Hero from './Components/Hero.jsx'
import Pageprodutos from './Components/Pageprodutos.jsx'
import HistoriaMissao from './Components/Historiamissao.jsx'
import Destaques from './Components/Destaques.jsx'
import Ondeestamos from './Components/Ondeestamos.jsx'
import Faleconosco from './Components/Faleconosco.jsx'
import Footer from './Components/Footer.jsx'
import Avaliacoes from './Components/Avaliacoes.jsx'


function App() {
  return (
    <div>
    <div>
      <Header /> 
    </div>
    <div>
      <Hero />
      <Destaques />
    <Pageprodutos />
    <Avaliacoes />
<HistoriaMissao />
<Ondeestamos />
<Faleconosco />
    </div>
    <div>
      <Footer />
    </div>
    </div>
  )
}

export default App
