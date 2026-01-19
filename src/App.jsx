import Header from './Components/Header.jsx'
import "../src/CSS/global.css"
import Hero from './Components/Hero.jsx'
import Pageprodutos from './Components/Pageprodutos.jsx'
import HistoriaMissao from './Components/Historiamissao.jsx'


function App() {
  return (
    <div>
    <div>
      <Header /> 
    </div>
    <div>
      <Hero />
    <Pageprodutos />
<HistoriaMissao />
    </div>
    </div>
  )
}

export default App
