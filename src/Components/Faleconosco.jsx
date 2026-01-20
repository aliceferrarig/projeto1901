import "/src/CSS/faleconosco.css";

function Contato() {
  return (
    // section principal da página de contato
    <section id="contato" className="contatocontainer">
      <h2 className="contatotitulo">Fale Conosco</h2>
      <form className="contatoform">
        <input type="text" placeholder="Seu Nome" className="contatoinput" />

        <input type="email" placeholder="Seu E-mail" className="contatoinput" />

        <button type="submit" className="contatobotao">
          Enviar Mensagem
        </button>
      </form>
    </section>
  );
}

export default Contato;
