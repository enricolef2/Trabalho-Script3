
const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    header {
      background-color: var(--primary-color, #2c3e50);
      color: var(--text-light, #ffffff);
      padding: 2rem 1rem;
      text-align: center;
    }

    h1 {
      margin: 0 0 0.5rem 0;
    }

    p {
      margin: 0;
    }
  </style>

  <header>
    <h1><slot name="titulo">Portfólio de Interação Web</slot></h1>
    <p><slot name="subtitulo">Bem-vindo ao repositório dos meus trabalhos da disciplina.</slot></p>
  </header>
`;

class SiteHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }
}

if (!customElements.get("site-header")) {
  customElements.define("site-header", SiteHeader);
}
