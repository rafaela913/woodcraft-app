import { PRODUCTS } from "../data/products.js";
import { readJSON, writeJSON } from "./store.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const product = PRODUCTS.find(p => p.id === id);

const imgEl = document.getElementById("pImg");
const nameEl = document.getElementById("pName");
const priceEl = document.getElementById("pPrice");
const noteEl = document.getElementById("note");
const addFavBtn = document.getElementById("addFavBtn");

if (!product){
  nameEl.textContent = "Product not found";
  priceEl.textContent = "";
  noteEl.textContent = "Try going back to the collection page.";
} else {
  imgEl.src = product.image;
  imgEl.alt = product.name;
  nameEl.textContent = product.name;
  priceEl.textContent = `$${product.price}`;
}

function getFavs(){
  return readJSON("woodcraft_favs", []);
}
function setFavs(list){
  writeJSON("woodcraft_favs", list);
}

function syncFavButton(){
  if (!product) return;
  const favs = getFavs();
  const isFav = favs.includes(product.id);
  addFavBtn.textContent = isFav ? "Remove favorite" : "Add to favorites";
}

addFavBtn.addEventListener("click", () => {
  if (!product) return;

  const favs = getFavs();
  const idx = favs.indexOf(product.id);

  if (idx >= 0) {
    favs.splice(idx, 1);
    noteEl.textContent = "Removed from favorites.";
  } else {
    favs.push(product.id);
    noteEl.textContent = "Added to favorites.";
  }

  setFavs(favs);
  syncFavButton();
  window.dispatchEvent(new Event("storage-sync"));
});

syncFavButton();
