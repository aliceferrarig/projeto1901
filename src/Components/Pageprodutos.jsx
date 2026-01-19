import Cardprodutos from "./Cardprodutos";
import "/src/CSS/pageproduto.css"
function Pageprodutos() {
  return (
    <div id="produtos" className="pagecontainer">
      <h2 className="sectiontitlecenter">Catálogo de Produtos</h2>
      <div className="cardlistcontainer">
        <Cardprodutos />
        <Cardprodutos />
        <Cardprodutos />
        <Cardprodutos />
      </div>
    </div>
  );
}

export default Pageprodutos;
