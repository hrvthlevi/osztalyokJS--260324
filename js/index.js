/* import { megjelenit } from "./poloska.js"; */
import { POLOSKALISTA } from "./adat.js";
import Polos from "./Polos.js";
import Poloskak from "./Poloskak.js";
/*jelenitsd meg a poloska az oldalon*/


const szuloELEM = document.querySelector(".tarolo");
const kedvencELem = document.querySelector(".kedvencek")
/* megjelenit(Polos,szuloELEM) */

/* const polos = new Polos(poloska, szuloELEM);
const agyiPoloska = new Polos(poloska2, szuloELEM); */
/* Példányosítom a Polos osztályz 
a példány neve Polos */

new Poloskak(POLOSKALISTA,szuloELEM)

/* console.log(polos.szuloELEM);
console.log(polos.getObj());
agyiPoloska.setObj("oltott");
/* polos.megjelenit() */
/* console.log(szuloELEM);
console.log(agyiPoloska.getObj()); */

const KEDVENCLISTA=[]
/* Itt kell tudnunk mire kattintottunk */
window.addEventListener("kedvencekhez",(event)=>{
    console.log(event.detail);
    KEDVENCLISTA.push(event.detail);
    new Poloskak(KEDVENCLISTA,kedvencELem)

   
})