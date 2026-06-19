class PopupInfo extends HTMLElement {
    constructor() {
        super();
        // Estabelece a raiz fantasma (Shadow Root) acoplada ao elemento
        this.shadow = this.attachShadow({ mode: 'open' }); 
        const template = document.getElementById('popup-template')
        this.shadow.appendChild(template.content.cloneNode(true))
    }

    connectedCallback() {


        let imgUrl = this.hasAttribute("img") ? this.getAttribute("img") : "default.png";
        const img = this.shadowRoot.querySelector('img')
        img.src = imgUrl;
        this.shadow.appendChild(wrapper);


    }
}

customElements.define("popup-template", PopupInfo);