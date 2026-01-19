import "../CSS/cardproduto.css"

function Cardproduto() {
  return (
    <div className="cardproduct">
      
       <img
  src="/img/racao.webp"
  alt=""
  className="cardimage"
/>
      <h3 className="cardtitle">Produtos Selecionados</h3>
      <span className="cardprice">R$ 199,99</span>
      <button className="cardbutton">Comprar</button>
    </div>
    
  );
}

export default Cardproduto;
