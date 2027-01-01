import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, getDocs, serverTimestamp, runTransaction } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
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
let wishes = new Map();

const prompts = [
  "¿Qué deseo quieres pedir para ti?", "¿Qué sueño te gustaría acercar a tu vida?",
  "¿Qué quieres que nunca falte en tus días?", "¿Qué aventura te gustaría vivir?",
  "¿Qué deseas para tu tranquilidad?", "¿Qué te gustaría aprender o descubrir?",
  "¿Qué alegría quieres regalarte?", "¿Qué te gustaría dejar atrás?",
  "¿Qué deseo tienes para alguien que quieres?", "¿Qué te gustaría que viviéramos juntos?",
  "¿Qué esperas encontrar en este nuevo año?", "¿Cuál es ese deseo que guardas en tu corazón?"
];
function note(message){ document.querySelector("#progress-note").textContent = message; }
function render(){
  grid.innerHTML = "";
  for(let n=1;n<=12;n++){
    const done = wishes.has(n);
    const button = document.createElement("button");
    button.className = `grape-button${done ? " done" : ""}`;
    button.type = "button";
    button.setAttribute("aria-label", done ? `Uva ${n}, deseo guardado` : `Abrir uva ${n}`);
    button.innerHTML = `<span class="grape-visual"><span class="grape-stem"></span><span class="grape-leaf"></span>${Array.from({length:7},()=>'<span class="grape-ball"></span>').join("")}<span class="grape-number">${n}</span></span><span class="grape-label">${done ? "Deseo guardado ♡" : `Uva ${n}`}</span>`;
    if(!done) button.addEventListener("click",()=>openWish(n));
    grid.append(button);
  }
  const done = wishes.size;
  document.querySelector("#progress-label").textContent = `${done} de 12`;
  document.querySelector("#progress-fill").style.width = `${done/12*100}%`;
  note(done===12 ? "¡Los doce deseos ya están guardados! 💚" : `${12-done} ${12-done===1?"uva por descubrir":"uvas por descubrir"}.`);
}
function openWish(n){
  currentNumber=n; document.querySelector("#modal-number").textContent=n;
  document.querySelector("#modal-title").textContent=prompts[n-1];
  input.value=""; count.textContent="0/500"; saveButton.disabled=false;
  modal.classList.remove("hidden"); input.focus();
}
function closeWish(){modal.classList.add("hidden");currentNumber=null;}
function closeList(){document.querySelector("#list-modal").classList.add("hidden");}
document.querySelector("#close-modal").addEventListener("click",closeWish);
modal.querySelector("[data-close]").addEventListener("click",closeWish);
document.querySelector("#close-list").addEventListener("click",closeList);
document.querySelector("#list-modal [data-close-list]").addEventListener("click",closeList);
document.querySelector("#finish-button").addEventListener("click",()=>document.querySelector("#final-modal").classList.add("hidden"));
input.addEventListener("input",()=>count.textContent=`${input.value.length}/500`);
async function loadWishes(){
  const snap=await getDocs(collection(db,"participants",uid,"wishes"));
  wishes=new Map(snap.docs.map(d=>[Number(d.id),d.data().text||""]));
  render();
}
document.querySelector("#view-wishes").addEventListener("click",()=>{
  const list=document.querySelector("#wishes-list"); list.innerHTML="";
  if(!wishes.size){const p=document.createElement("p");p.className="empty-wishes";p.textContent="Todavía no has guardado deseos. Elige una uva y escribe el primero. 💚";list.append(p);}
  else [...wishes.entries()].sort((a,b)=>a[0]-b[0]).forEach(([n,text])=>{
    const item=document.createElement("article");item.className="wish-entry";
    const title=document.createElement("strong");title.textContent=`UVA ${n} · DESEO GUARDADO`;
    const body=document.createElement("p");body.textContent=text;item.append(title,body);list.append(item);
  });
  document.querySelector("#list-modal").classList.remove("hidden");
});
saveButton.addEventListener("click",async()=>{
  const value=input.value.trim(); if(!value||!currentNumber||!uid)return;
  saveButton.disabled=true;saveButton.textContent="Guardando con cariño...";
  try{
    const n=currentNumber;const ref=doc(db,"participants",uid,"wishes",String(n));
    await runTransaction(db,async tx=>{
      const existing=await tx.get(ref);if(existing.exists())throw new Error("Este deseo ya está guardado.");
      tx.set(ref,{number:n,text:value,createdAt:serverTimestamp()});
    });
    wishes.set(n,value);closeWish();render();
    if(wishes.size===12)setTimeout(()=>document.querySelector("#final-modal").classList.remove("hidden"),650);
  }catch(error){
    console.error(error);alert("No se pudo guardar el deseo. Comprueba tu conexión e inténtalo de nuevo.");
    saveButton.disabled=false;
  }finally{saveButton.textContent="Guardar mi deseo ♡";}
});
render();
try{
  const credential=await signInAnonymously(auth);uid=credential.user.uid;await loadWishes();
}catch(error){
  console.error(error);note("Las uvas se ven preciosas, pero falta conectar Firebase para guardar los deseos.");
}
