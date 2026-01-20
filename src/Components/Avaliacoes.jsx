import "/src/CSS/avaliacoes.css";

function Avaliacoes() {
  return (
    <section className="avaliacoescontainer">

      <h2 className="avaliacoestitulo">O que nossos clientes dizem</h2>

      <div className="avaliacoeslista">

        <div className="avaliacaocard">
          <p className="avaliacaotexto">
            Atendimento excelente! Meu cachorro adorou os produtos e o cuidado da equipe.
          </p>
          <span className="avaliacaonome">– Mariana Souza</span>
          <div className="avaliacaostars">★★★★★</div>
        </div>

        <div className="avaliacaocard">
          <p className="avaliacaotexto">
            Loja organizada, produtos de qualidade e preço justo. Recomendo muito!
          </p>
          <span className="avaliacaonome">– Carlos Mendes</span>
          <div className="avaliacaostars">★★★★★</div>
        </div>

        <div className="avaliacaocard">
          <p className="avaliacaotexto">
            Sempre compro para minha gata aqui. Ótimo atendimento e variedade.
          </p>
          <span className="avaliacaonome">– Fernanda Lima</span>
          <div className="avaliacaostars">★★★★☆</div>
        </div>

      </div>

    </section>
  );
}

export default Avaliacoes;
