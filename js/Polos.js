export default class Polos {
  /* Új osztály, ami megjeleníti a poloska adatait és hozzárendelünk valamilyen viselkedést egységbe zárjuk az adatokat és hozzájuk tartozó
    adat- adattag
    viselkedés - cselekvés - tagfüggvények
    
    adattag lehet lehet privát vagy publikus*/
  #obj = {}; /* privát adattag */

  constructor(obj, szuloELEM) {
    /* this.kep = obj.kep;
    this.nev = obj.nev; */
    this.#obj = obj; /* publikus */
    this.szuloELEM = szuloELEM; /* publikus */
    this.megjelenit();

const gombElem = this.szuloELEM.lastElementChild.querySelector("button");
    gombElem.addEventListener("click", (event) => {
      console.log("event.target", event.target);
      console.log("this", this);
      this.#obj.kedvenc = true;
      this.sajatEsemeny();
    });
  }
  megjelenit() {
    let kod = `
        <div class="kartya">
            <img src="${this.#obj.kep}" alt="${this.#obj.nev}" />
            <p>${this.#obj.nev}
            <span>${this.#obj.kedvenc ? "🪲" : "🪳"}</span></p>
            <button>Kedvenc ${this.#obj.nev}</button>
        </div>
    `;
    this.szuloELEM.insertAdjacentHTML("beforeend", kod);
  }
  sajatEsemeny() {
    console.log("sajátesemény");
    const e = new CustomEvent("kedvencekhez", { detail: this.#obj });
    window.dispatchEvent(e);
  }
  getObj() {
    /* getter, privát adattagot adja vissza */
    return this.#obj;
  }
  setObj(ertek) {
    /* Setteren keresztül módosítjuk az adattag értékeit, ellenőrzést tudunK végezni */
    if (ertek === "oltott") {
      this.#obj.oltott = true;
    } else if (ertek === "nem oltott") {
      this.#obj.oltott = false;
    } else {
      console.log("nem megfejelő érték");
    }
  }
}
