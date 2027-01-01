import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, getDocs, query, orderBy, serverTimestamp, runTransaction } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const grid = document.querySelector("#grape-grid");
const modal = document.querySelector("#wish-modal");
const input = document.querySelector("#wish-input");
const saveButton = document.querySelector("#save-wish");
const count = document.querySelector("#char-count");
let currentNumber = null;
let uid = null;
let wishes = new Set();
let firebaseReady = false;

const prompts = [
  "¿Qué deseo quieres pedir para ti?",
  "¿Qué te gustaría lograr este año?",
  "¿Qué quieres que nunca falte en tu vida?",
  "¿Qué sueño te gustaría cumplir?",
  "¿Qué deseas para tu tranquilidad?",
  "¿Qué aventura te gustaría vivir?",
  "¿Qué deseas aprender o descubrir?",
  "¿Qué quieres dejar atrás?",
  "¿Qué deseo tienes para alguien que quieres?",
  "¿Qué te gustaría que viviéramos juntos?",
  "¿Qué esperas encontrar en este nuevo año?",
  "¿Cuál es ese deseo que guardas en tu corazón?"
];

function showError(message) {
  document.querySelector("#progress-note").textContent = message;
}
function render() {
  grid.innerHTML = "";
  for (let n = 1; n <= 12; n++) {
    const eaten = wishes.has(n);
    const button = document.createElement("button");
    button.className = `grape-button${eaten ? " eaten" : ""}`;
    button.type = "button";
    button.disabled = eaten;
    button.setAttribute("aria-label", eaten ? `Uva ${n}, completada` : `Abrir uva ${n}`);
    button.innerHTML = `<span class="grape-visual"><span class="grape-stem"></span>${Array.from({length:7}, () => '<span class="grape-ball"></span>').join("")}<span class="grape-number">${n}</span></span><span class="grape-label">${eaten ? "Comida ✓" : `Uva ${n}`}</span>`;
    if (!eaten) button.addEventListener("click", () => openWish(n));
    grid.append(button);
  }
  const done = wishes.size;
  document.querySelector("#progress-label").textContent = `${done} de 12`;
  document.querySelector("#progress-fill").style.width = `${done / 12 * 100}%`;
  document.querySelector("#progress-note").textContent = done === 12 ? "¡Completaste tus 12 deseos! 💚" : `${12-done} ${12-done===1?"uva":"uvas"} por descubrir.`;
  if (done === 12) setTimeout(() => document.querySelector("#final-modal").classList.remove("hidden"), 850);
}
function openWish(n) {
  currentNumber = n;
  document.querySelector("#modal-number").textContent = n;
  document.querySelector("#modal-title").textContent = prompts[n-1];
  input.value = "";
  count.textContent = "0/500";
  saveButton.disabled = false;
  modal.classList.remove("hidden");
  input.focus();
}
function closeWish() { modal.classList.add("hidden"); currentNumber = null; }
document.querySelector("#close-modal").addEventListener("click", closeWish);
modal.querySelector(".modal-backdrop").addEventListener("click", closeWish);
document.querySelector("#finish-button").addEventListener("click", () => document.querySelector("#final-modal").classList.add("hidden"));
input.addEventListener("input", () => count.textContent = `${input.value.length}/500`);

async function loadWishes() {
  const ref = collection(db, "participants", uid, "wishes");
  const snap = await getDocs(ref);
  wishes = new Set(snap.docs.map(d => Number(d.id)).filter(n => n >= 1 && n <= 12));
  render();
}
saveButton.addEventListener("click", async () => {
  const value = input.value.trim();
  if (!value || !currentNumber || !uid) return;
  saveButton.disabled = true;
  saveButton.textContent = "Guardando...";
  try {
    const wishRef = doc(db, "participants", uid, "wishes", String(currentNumber));
    await runTransaction(db, async tx => {
      const existing = await tx.get(wishRef);
      if (existing.exists()) throw new Error("Esta uva ya fue guardada.");
      tx.set(wishRef, { number: currentNumber, text: value, createdAt: serverTimestamp() });
    });
    const eatenNumber = currentNumber;
    closeWish();
    const grapeButton = [...grid.querySelectorAll(".grape-button")].find((b) => b.getAttribute("aria-label") === `Abrir uva ${eatenNumber}`);
    if (grapeButton) {
      grapeButton.classList.add("eaten");
      grapeButton.disabled = true;
      grapeButton.querySelector(".grape-label").textContent = "¡Ñam! 💚";
    }
    wishes.add(eatenNumber);
    setTimeout(() => render(), 1000);
  } catch (error) {
    console.error(error);
    alert("No se pudo guardar el deseo. Revisa tu conexión e inténtalo otra vez.");
    saveButton.disabled = false;
    saveButton.textContent = "Guardar y comer la uva ✨";
  } finally {
    saveButton.textContent = "Guardar y comer la uva ✨";
  }
});

render(); // Muestra las 12 uvas aunque Firebase aún no esté configurado.
try {
  const credential = await signInAnonymously(auth);
  uid = credential.user.uid;
  await loadWishes();
  firebaseReady = true;
} catch (error) {
  console.error(error);
  showError("Las uvas están listas, pero aún no se pueden guardar deseos: falta conectar Firebase.");
}
