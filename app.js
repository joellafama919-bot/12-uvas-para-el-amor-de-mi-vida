
const grapeGrid = document.getElementById("grape-grid");
const wishModal = document.getElementById("wish-modal");
const listModal = document.getElementById("list-modal");

const wishInput = document.getElementById("wish-input");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const progressNote = document.getElementById("progress-note");

let selectedGrape = null;

const wishes = JSON.parse(
  localStorage.getItem("risita-deseos") || "{}"
);

const prompts = [
  "¿Qué sueño quieres cumplir este año?",
  "¿Qué te gustaría regalarte a ti misma?",
  "¿Qué lugar sueñas con conocer?",
  "¿Qué te hace verdaderamente feliz?",
  "¿Qué quieres dejar atrás?",
  "¿Qué aventura te gustaría vivir?",
  "¿Qué deseas para tu familia?",
  "¿Qué meta quieres alcanzar?",
  "¿Qué recuerdo bonito quieres crear?",
  "¿Qué te gustaría aprender?",
  "¿Qué deseo guardas en tu corazón?",
  "¿Cómo imaginas tu año perfecto?"
];

function saveWishes() {
  localStorage.setItem(
    "risita-deseos",
    JSON.stringify(wishes)
  );
}

function createGrapes() {
  grapeGrid.innerHTML = "";

  for (let i = 1; i <= 12; i++) {
    const button = document.createElement("button");

    button.className = "grape-button";
    button.type = "button";

    if (wishes[i]) button.classList.add("done");

    button.innerHTML = `
      <span class="single-grape-wrap">
        <span class="single-grape"></span>
        <span class="single-grape-leaf"></span>
        <span class="grape-number">${i}</span>
      </span>
      <span class="grape-label">
        ${wishes[i] ? "Deseo guardado ♡" : "Deseo " + i}
      </span>
    `;

    button.addEventListener("click", () => openGrape(i));

    grapeGrid.appendChild(button);
  }

  updateProgress();
}

function openGrape(number) {
  selectedGrape = number;

  document.getElementById("modal-number").textContent = number;

  wishInput.value = wishes[number] || "";

  document.getElementById("modal-title").textContent =
    wishes[number]
      ? "Tu deseo especial 💚"
      : prompts[number - 1];

  document.getElementById("save-wish").textContent =
    wishes[number]
      ? "Deseo guardado ♡"
      : "Guardar mi deseo ♡";

  document.getElementById("char-count").textContent =
    wishInput.value.length + "/500";

  wishModal.classList.remove("hidden");
}

document.getElementById("save-wish").addEventListener("click", () => {
  const value = wishInput.value.trim();

  if (!value) {
    alert("Primero escribe tu deseo, preciosa. 💚");
    return;
  }

  if (wishes[selectedGrape]) return;

  wishes[selectedGrape] = value;

  saveWishes();

  wishModal.classList.add("hidden");

  createGrapes();

  if (Object.keys(wishes).length === 12) {
    document.getElementById("final-modal").classList.remove("hidden");
  }
});

wishInput.addEventListener("input", () => {
  document.getElementById("char-count").textContent =
    wishInput.value.length + "/500";
});

function updateProgress() {
  const count = Object.keys(wishes).length;

  progressLabel.textContent = `${count} de 12`;
  progressFill.style.width = `${count / 12 * 100}%`;

  progressNote.textContent =
    count === 12
      ? "¡Los doce deseos están guardados! 💚"
      : `Ya has descubierto ${count} de 12 deseos.`;
}

document.getElementById("view-wishes").addEventListener("click", () => {
  const container = document.getElementById("wishes-list");

  container.innerHTML = "";

  const entries = Object.entries(wishes);

  if (!entries.length) {
    container.innerHTML =
      '<p class="empty-wishes">Todavía no hay deseos guardados. ¡Elige tu primera uva! 🍇</p>';
  } else {
    entries.forEach(([number, wish]) => {
      const entry = document.createElement("article");
      entry.className = "wish-entry";

      const heading = document.createElement("strong");
      heading.textContent = `Uva número ${number} 💚`;

      const paragraph = document.createElement("p");
      paragraph.textContent = wish;

      entry.append(heading, paragraph);
      container.appendChild(entry);
    });
  }

  listModal.classList.remove("hidden");
});

document.getElementById("close-modal").onclick = () =>
  wishModal.classList.add("hidden");

document.getElementById("close-list").onclick = () =>
  listModal.classList.add("hidden");

document.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", () =>
    wishModal.classList.add("hidden")
  );
});

document.querySelectorAll("[data-close-list]").forEach(element => {
  element.addEventListener("click", () =>
    listModal.classList.add("hidden")
  );
});

document.getElementById("finish-button").onclick = () =>
  document.getElementById("final-modal").classList.add("hidden");

// Descripción romántica de ella al tocar su retrato.
const portrait = document.querySelector(".portrait-wrap");

portrait.style.cursor = "pointer";
portrait.setAttribute("role", "button");
portrait.setAttribute("tabindex", "0");

function showPortraitMessage() {
  const modal = document.createElement("div");

  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-backdrop"></div>
    <section class="modal-card">
      <button class="close-button" aria-label="Cerrar">×</button>
      <div class="modal-decoration">🌷</div>
      <p class="eyebrow">LO QUE MIS OJOS VEN EN TI</p>
      <h2>Mi risita hermosa</h2>
      <p class="modal-copy" style="font-size:15px;line-height:1.9">
        Si pudiera explicarte lo que veo cuando te miro,
        empezaría por tu sonrisa, esa que tiene la capacidad
        de alegrarme incluso los días más difíciles.
        <br><br>
        Veo a una mujer hermosa, especial, dulce y llena
        de luz. Alguien que merece que la vida le regale
        cosas tan bonitas como las que lleva en su corazón.
        <br><br>
        Y si hay algo que quiero que nunca olvides,
        es que para mí no eres una persona más:
        eres mi risita hermosa. 💚
        <br><br>
        Con amor, Joel. ♡
      </p>
    </section>
  `;

  document.body.appendChild(modal);

  modal.querySelector(".close-button").onclick = () => modal.remove();

  modal.querySelector(".modal-backdrop").onclick = () => modal.remove();
}

portrait.addEventListener("click", showPortraitMessage);

portrait.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showPortraitMessage();
  }
});

createGrapes();
