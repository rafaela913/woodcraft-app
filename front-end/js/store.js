export function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  }
  
  export function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  
  export function money(n) {
    return `$${Number(n).toFixed(0)}`;
  }
  
  export function cartCount(cart) {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }
  