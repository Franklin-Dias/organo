import "./Rodape.css";

const Rodape = () => {
  return (
    <footer className="footer">
      <section>
        <ul>
          <li>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <img src="/imagens/imagens/fb.png" alt="Logo Facebook" />
            </a>
          </li>
          <li>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
              <img src="/imagens/imagens/tw.png" alt="Logo twitter" />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/imagens/imagens/ig.png" alt="Logo Facebook" />
            </a>
          </li>
          <li>
            <img src="/imagens/imagens/logo.png" alt="Logo Organo" />
          </li>
          <li>
            <p>Desenvolvido por Alura.</p>
          </li>
        </ul>
      </section>
    </footer>
  );
};

export default Rodape;
