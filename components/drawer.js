
class DrawerBox extends HTMLElement {
  constructor() {
    super();

    const content = document.createDocumentFragment();

    while (this.firstChild) {
      content.appendChild(this.firstChild);
    }

    this.innerHTML = `
      <button class="drawer-button">
        <span>${this.getAttribute("title") || "Drawer"}</span>
        <span class="arrow">▼</span>
      </button>

      <div class="drawer"></div>
    `;

    this.querySelector(".drawer").appendChild(content);

    this.button = this.querySelector("button");
    this.drawer = this.querySelector(".drawer");

    this.button.onclick = () => this.toggle();
  }

  toggle() {
    const isOpen = this.classList.contains("open");

    if (isOpen) {
      // Close
      // this.drawer.style.maxHeight = this.drawer.scrollHeight + "px";

      requestAnimationFrame(() => {
        // this.drawer.style.maxHeight = "0px";
      });

      this.classList.remove("open");

    } else {
      // Open
      this.classList.add("open");
      // this.drawer.style.maxHeight = this.drawer.scrollHeight + "px";
    }
  }
}

customElements.define("drawer-box", DrawerBox);