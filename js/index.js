/* import { megjelenit } from "./poloska.js"; */
import Polos from "./Polos.js";
/*jelenitsd meg a poloska az oldalon*/
const poloska = {
  kep: "img/polos.jpg",
  nev: "Polos, mert nem becézzük",
};
const poloska2 = {
  kep: "img/agyi_polos.jpg",
  nev: "Ágyi Polos, mert szintén nem becézzük",
};

const szuloELEM = document.querySelector(".tarolo");
/* megjelenit(Polos,szuloELEM) */

const polos = new Polos(poloska, szuloELEM);
const agyiPoloska = new Polos(poloska2, szuloELEM);
/* Példányosítom a Polos osztályz 
a példány neve Polos */

console.log(polos.szuloELEM);
console.log(polos.getObj());
agyiPoloska.setObj("oltott");
/* polos.megjelenit() */
console.log(szuloELEM);
console.log(agyiPoloska.getObj());