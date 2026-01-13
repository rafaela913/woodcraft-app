import { readJSON, writeJSON } from "./store.js";

const form = document.getElementById("contactForm");
const ok = document.getElementById("contactSuccess");
const err = document.getElementById("contactError");

function isEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const firstName = form.querySelector('[name="firstName"]').value.trim();
  const lastName  = form.querySelector('[name="lastName"]').value.trim();
  const email     = form.querySelector('[name="email"]').value.trim();
  const message   = form.querySelector('[name="message"]').value.trim();

  const valid = firstName && lastName && isEmail(email) && message.length >= 10;

  ok.hidden = true;
  err.hidden = true;

  if (!valid){
    err.hidden = false;
    return;
  }

  // save messages locally (demo)
  const inbox = readJSON("woodcraft_messages", []);
  inbox.push({
    firstName, lastName, email, message,
    createdAt: new Date().toISOString()
  });
  writeJSON("woodcraft_messages", inbox);

  form.reset();
  ok.hidden = false;
});
