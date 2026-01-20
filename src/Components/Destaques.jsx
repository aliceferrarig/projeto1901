import "/src/CSS/destaques.css";

function Destaques() {
  return (
    <section className="sectioncontainer destaquescontainer">

      {/* CACHORRO */}
      <div className="destaquescoluna">
        <h2 className="titledestaques">Destaques para cachorro</h2>

        <div className="listadestaques">

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/racao.jpg" alt="" />
            </div>
            <p>Rações</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/higiene.jpg" alt="" />
            </div>
            <p>Higiene e limpeza</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/medicina.jpg" alt="" />
            </div>
            <p>Medicina e saúde</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/acessorios.jpg" alt="" />
            </div>
            <p>Acessórios de alimentação</p>
          </div>

        </div>
      </div>

      {/* GATO */}
      <div className="destaquescoluna">
        <h2 className="titledestaques">Destaques para gato</h2>

        <div className="listadestaques">

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/racao.jpg" alt="" />
            </div>
            <p>Rações</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/higiene.jpg" alt="" />
            </div>
            <p>Caixa de areia e limpeza</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/medicina.jpg" alt="" />
            </div>
            <p>Medicina e saúde</p>
          </div>

          <div className="carddestaque">
            <div className="icondestaque">
              <img src="/img/acessorios.jpg" alt="" />
            </div>
            <p>Acessórios</p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Destaques;
