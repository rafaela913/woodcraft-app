import { readJSON } from "./store.js";

function updateBadges() {
  const favs = readJSON("woodcraft_favs", []);
  const favBadge = document.getElementById("favBadge");
  if (favBadge) favBadge.textContent = String(favs.length);
}

updateBadges();

window.addEventListener("storage-sync", updateBadges);
window.addEventListener("storage", updateBadges);
