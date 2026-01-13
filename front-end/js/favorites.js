import { PRODUCTS } from "../data/products.js";
import { readJSON, writeJSON, money } from "./store.js";

const grid = document.getElementById("favGrid");
const empty = document.getElementById("favEmpty");

function getFavs(){ return readJSON("woodcraft_favs", []); }
function setFavs(v){ writeJSON("woodcraft_favs", v); }

function render(){
  const favIds = getFavs();
  const favProducts = PRODUCTS.filter(p => favIds.includes(p.id));

  grid.innerHTML = "";
  empty.hidden = favProducts.length !== 0;

  favProducts.forEach(p => {
    const card = document.createElement("div");
    card.className = "f-card";
    card.innerHTML = `
      <a class="f-img" href="product.html?id=${encodeURIComponent(p.id)}">
        <img src="${p.image}" alt="${p.name}">
      </a>
      <div class="f-bar">
        <span>${p.name}</span>
        <span>${money(p.price)}</span>
      </div>
      <div class="f-actions">
        <button class="f-btn" data-remove="${p.id}">Remove</button>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-remove");
      setFavs(getFavs().filter(x => x !== id));
      window.dispatchEvent(new Event("storage-sync"));
      render();
    });
  });
}

render();
