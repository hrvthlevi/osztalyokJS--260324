import Polos from "./Polos.js";

/* ez az osztály fogja a Kutya-t példányosítani annyiszor ahány eleme van a listának */
export default class Poloskak {
  #lista = [];
  constructor(lista, szuloElem) {
    this.#lista = lista;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }
  megjelenit() {
    /* itt kell végigmenni a listán */
    /* annyiszor peldányosítsuk a Poloskát ahány poloska van */
    this.szuloElem.innerHTML = "";
    this.#lista.forEach((elem, i) => {
      const p = new Polos(elem, this.szuloElem);
    });
  }
}
