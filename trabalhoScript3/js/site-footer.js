
const template = document.createElement("template");
template.innerHTML = `
  <style>
    /* margin-top: auto empurra o rodapé para o fim da tela (body é flex) */
    :host {
      display: block;
      margin-top: auto;
    }

    footer {
      background-color: var(--primary-color, #2c3e50);
      color: var(--text-light, #ffffff);
      text-align: center;
      padding: 1rem;
    }

    p {
      margin: 0;
    }
  </style>

  <footer>
    <p><slot>Desenvolvido para a disciplina de Interação Web - TADS</slot></p>
  </footer>
`;

class SiteFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }
}

if (!customElements.get("site-footer")) {
  customElements.define("site-footer", SiteFooter);
}
