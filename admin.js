import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collectionGroup, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig, ADMIN_EMAIL } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const status = document.querySelector("#admin-status");
const loginCard = document.querySelector("#login-card");
const results = document.querySelector("#results");
const logout = document.querySelector("#logout");

document.querySelector("#login").addEventListener("click", async () => {
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e) {
    status.textContent = "No se pudo iniciar sesión. Verifica el correo y la contraseña.";
  }
});
logout.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, async user => {
  results.innerHTML = "";
  if (!user) {
    loginCard.hidden = false; logout.hidden = true;
    status.textContent = "Inicia sesión para consultar los deseos.";
    return;
  }
  if (!user.email || user.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    await signOut(auth);
    status.textContent = "Esta cuenta no tiene acceso al panel.";
    return;
  }
  loginCard.hidden = true; logout.hidden = false;
  status.textContent = "Cargando deseos guardados...";
  try {
    const snap = await getDocs(query(collectionGroup(db, "wishes"), orderBy("number")));
    const docs = snap.docs.sort((a,b) => Number(a.id)-Number(b.id));
    if (!docs.length) status.textContent = "Todavía no hay deseos guardados.";
    else status.textContent = `${docs.length} deseo(s) guardado(s). Los deseos no se pueden editar desde aquí.`;
    for (const d of docs) {
      const data = d.data();
      const card = document.createElement("article");
      card.className = "wish-card";
      const title = document.createElement("h3");
      title.textContent = `Uva ${data.number}`;
      const body = document.createElement("p");
      body.textContent = data.text || "";
      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString("es-CO") : "Fecha pendiente";
      card.append(title, body, meta);
      results.append(card);
    }
  } catch (e) {
    console.error(e);
    status.textContent = "No se pudieron cargar los deseos. Revisa las reglas de Firestore.";
  }
});
