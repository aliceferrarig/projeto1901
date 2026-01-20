import Cardprodutos from "./Cardprodutos";
import "/src/CSS/pageproduto.css"
function Pageprodutos() {
  return (
    <div id="produtos" className="pagecontainer">
      <h2 className="sectiontitlecenter">Queridinhos que a Petlove recomenda</h2>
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
