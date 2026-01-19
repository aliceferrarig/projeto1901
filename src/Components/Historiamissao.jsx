import "/src/CSS/historiamissao.css";

export default function HistoriaMissao() {
  return (
    <section id="historia" className="historiacontainer">
      <h2 className="titlehistoria">Nossa História e Missão</h2>
      {/* história */}
      <p>
        O Pet Shop Patinhas & Cia nasceu do amor pelos animais e da vontade de
        oferecer um lugar onde os pets fossem tratados como parte da família.
        Desde o início, nosso objetivo sempre foi unir qualidade, carinho e
        confiança em cada produto e serviço.itos à mão, com atenção a cada
        detalhe e ingredientes selecionados. Começamos pequenos, atendendo a
        comunidade local, e com o tempo crescemos graças à confiança dos nossos
        clientes e ao cuidado que temos com cada pet que passa por aqui. Hoje,
        seguimos evoluindo, sempre buscando novidades e soluções que garantam
        mais saúde, conforto e felicidade para cães e gatos
      </p>
      {/* missão */}
      <p>
        Nossa missão é cuidar do bem-estar dos pets, oferecendo produtos de
        qualidade, atendimento humanizado e um ambiente acolhedor para tutores e
        seus companheiros. Acreditamos que cada animal é único e merece atenção,
        respeito e muito carinho. Por isso, trabalhamos todos os dias para ser
        mais do que um pet shop: queremos ser um parceiro na vida do seu pet.
      </p>
      {/* valores */}
      <div className="valores">
        <span>
          <strong>🐶 Preço de Fábrica</strong>
        </span>
        <span>
          <strong>🐱 Amor e Zelo</strong>
        </span>
        <span>
          <strong>🤍 Cuidado com o seu Pet</strong>
        </span>
      </div>
    </section>
  );
}
