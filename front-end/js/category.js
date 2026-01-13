import { PRODUCTS } from "../data/products.js";

const params = new URLSearchParams(window.location.search);
const cat = (params.get("cat") || "chairs").toLowerCase();

const titleEl = document.getElementById("catTitle");
const gridEl = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const CAT_LABELS = {
  chairs: "chairs",
  drawers: "side drawers",
  lamps: "lamps",
  tables: "side tables"
};

titleEl.textContent = CAT_LABELS[cat] || cat;

function sortItems(items, mode){
  const arr = [...items];
  if (mode === "name-asc") arr.sort((a,b)=>a.name.localeCompare(b.name));
  if (mode === "price-asc") arr.sort((a,b)=>a.price - b.price);
  if (mode === "price-desc") arr.sort((a,b)=>b.price - a.price);
  return arr;
}

function render(){
  const q = (searchInput.value || "").trim().toLowerCase();
  const mode = sortSelect.value;

  let items = PRODUCTS.filter(p => p.category === cat);
  if (q) items = items.filter(p => p.name.toLowerCase().includes(q));

  items = sortItems(items, mode);

  gridEl.innerHTML = "";

  // first tile: text tile like the example
  const textTile = document.createElement("article");
  textTile.className = "cat-cell cat-text";
  textTile.innerHTML = `
    <div class="cat-text-small">New collection</div>
    <div class="cat-text-big">AW25</div>
    <div class="cat-brand">Woodcraft</div>
  `;
  gridEl.appendChild(textTile);

  items.forEach((p, idx) => {
    const a = document.createElement("a");
    a.className = "cat-cell";
    if ((idx + 1) % 6 === 0) a.classList.add("cat-wide");
    a.href = `product.html?id=${encodeURIComponent(p.id)}`;
    a.innerHTML = `<img src="${p.image}" alt="${p.name}">`;
    gridEl.appendChild(a);
  });
}

searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);

render();
