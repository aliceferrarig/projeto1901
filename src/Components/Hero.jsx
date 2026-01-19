import "../CSS/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="herotext">
        <h1>Tudo para o bem-estar do seu pet</h1>
        <p>Alimentação, carinho e cuidado em um só lugar.</p>
        <button>Ver Produtos</button>
      </div>

  <div className="heroimage">
    <img src="/img/hero2.jpg" alt="Pets felizes" />
  </div>
</section>
  )
}
export default Hero;