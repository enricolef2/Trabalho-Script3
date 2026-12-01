
const ITENS_DO_MENU = [
  { href: "index.html", texto: "Apresentação" },
  { href: "editorCor.html", texto: "Trabalho 1 (Editor de Menus)" },
  { href: "prova.html", texto: "Trabalho 2 (Prova On-line)" },
  { href: "#", texto: "Trabalho 3" },
];

const estilos = `
  :host {
    display: block;
  }

  nav {
    background-color: var(--secondary-color, #3498db);
    padding: 1rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  a {
    display: inline-block;
    color: var(--text-light, #ffffff);
    text-decoration: none;
    font-weight: bold;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background 0.3s;
  }

  a:hover,
  a.ativo {
    background-color: rgba(255, 255, 255, 0.2);
  }

  a.ativo {
    box-shadow: inset 0 -3px 0 var(--text-light, #ffffff);
  }

  a:focus-visible {
    outline: 3px solid var(--text-light, #ffffff);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    a {
      transition: none;
    }
  }
`;


function nomeDaPaginaAtual() {
  const arquivo = location.pathname.split("/").pop().replace(/\.html$/, "");
  return arquivo || "index";
}

class SiteNav extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const atual = nomeDaPaginaAtual();

    const itens = ITENS_DO_MENU.map(({ href, texto }) => {
      const ehAtual = href.replace(/\.html$/, "") === atual;
      const marcacao = ehAtual ? ' class="ativo" aria-current="page"' : "";
      return `<li><a href="${href}"${marcacao}>${texto}</a></li>`;
    });

    this.shadowRoot.innerHTML = `
      <style>${estilos}</style>
      <nav aria-label="Navegação principal">
        <ul>${itens.join("")}</ul>
      </nav>
    `;
  }
}

if (!customElements.get("site-nav")) {
  customElements.define("site-nav", SiteNav);
}
