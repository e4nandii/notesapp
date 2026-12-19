
// ===== KATALOGU =====

const katalogu = [
  { id: 1, titulli: "GTA VI", tipi: "loje", zhanri: "Aksion", viti: 2013, vleresimi: 9.5, ikona: "🚗" },
  { id: 2, titulli: "Counter-Strike 2", tipi: "loje", zhanri: "FPS", viti: 2023, vleresimi: 9.2, ikona: "🎯" },
  { id: 3, titulli: "Fortnite", tipi: "loje", zhanri: "Battle Royale", viti: 2017, vleresimi: 8.8, ikona: "🎮" },
  { id: 4, titulli: "Minecraft", tipi: "loje", zhanri: "Aventurë", viti: 2011, vleresimi: 9.4, ikona: "🧱" },
  { id: 5, titulli: "EA Sports FC 26", tipi: "loje", zhanri: "Sport", viti: 2025, vleresimi: 8.5, ikona: "⚽" },
  { id: 6, titulli: "Rocket League", tipi: "loje", zhanri: "Sport", viti: 2015, vleresimi: 9.0, ikona: "🏎️" },
  { id: 7, titulli: "Valorant", tipi: "loje", zhanri: "FPS", viti: 2020, vleresimi: 8.9, ikona: "🎯" },
  { id: 8, titulli: "Tekken 8", tipi: "loje", zhanri: "Aksion", viti: 2024, vleresimi: 9.1, ikona: "🥊" },
  { id: 9, titulli: "Interstellar", tipi: "film", zhanri: "Fantashkencë", viti: 2014, vleresimi: 9.4, ikona: "🚀" },
  { id: 10, titulli: "The Dark Knight", tipi: "film", zhanri: "Aksion", viti: 2008, vleresimi: 9.5, ikona: "🦇" },
  { id: 11, titulli: "Avatar", tipi: "film", zhanri: "Fantashkencë", viti: 2009, vleresimi: 8.8, ikona: "🌍" },
  { id: 12, titulli: "Oppenheimer", tipi: "film", zhanri: "Dramë", viti: 2023, vleresimi: 9.0, ikona: "🎬" },
  { id: 13, titulli: "Inception", tipi: "film", zhanri: "Fantashkencë", viti: 2010, vleresimi: 9.3, ikona: "🌀" },
  { id: 14, titulli: "John Wick 4", tipi: "film", zhanri: "Aksion", viti: 2023, vleresimi: 8.7, ikona: "🎥" },
  { id: 15, titulli: "Dune: Part Two", tipi: "film", zhanri: "Aventurë", viti: 2024, vleresimi: 9.1, ikona: "🏜️" },
  { id: 16, titulli: "Spider-Man", tipi: "film", zhanri: "Aventurë", viti: 2021, vleresimi: 8.9, ikona: "🕷️" }
];

const grid = document.getElementById("grid");
const kerko = document.getElementById("kerko");
const zhanri = document.getElementById("zhanri");
const renditja = document.getElementById("renditja");
const rezultatet = document.getElementById("rezultatet");

let filtriAktiv = "te-gjitha";
let favorite = [];

try {
  favorite = JSON.parse(localStorage.getItem("favorite")) || [];
  if (!Array.isArray(favorite)) favorite = [];
} catch {
  favorite = [];
}

// ===== ZHANRET =====

const zhanret = [...new Set(katalogu.map(item => item.zhanri))];

zhanret.sort().forEach(z => {
  const option = document.createElement("option");
  option.value = z;
  option.textContent = z;
  zhanri.appendChild(option);
});

// ===== PARAQITJA E KATALOGUT =====

function shfaqKatalogun() {
  let lista = katalogu.filter(item => {
    const perputhetTitulli = item.titulli
      .toLowerCase()
      .includes(kerko.value.trim().toLowerCase());

    const perputhetZhanri =
      zhanri.value === "te-gjitha" ||
      item.zhanri === zhanri.value;

    const perputhetTipi =
      filtriAktiv === "te-gjitha" ||
      item.tipi === filtriAktiv ||
      (filtriAktiv === "favorite" && favorite.includes(item.id));

    return perputhetTitulli &&
           perputhetZhanri &&
           perputhetTipi;
  });

  if (renditja.value === "vleresimi") {
    lista.sort((a, b) => b.vleresimi - a.vleresimi);
  }

  if (renditja.value === "viti") {
    lista.sort((a, b) => b.viti - a.viti);
  }

  if (renditja.value === "titulli") {
    lista.sort((a, b) => a.titulli.localeCompare(b.titulli));
  }

  rezultatet.textContent = `${lista.length} rezultate u gjetën`;

  grid.innerHTML = "";

  if (lista.length === 0) {
    grid.innerHTML = `
      <p class="empty">Nuk u gjet asnjë rezultat.</p>
    `;
    return;
  }

  lista.forEach(item => {
    const eshteFavorite = favorite.includes(item.id);

    grid.innerHTML += `
      <article class="card">

        <div class="card__image">
          ${item.ikona}
        </div>

        <button
          class="favorite-btn ${eshteFavorite ? "active" : ""}"
          onclick="ndryshoFavorite(${item.id})"
          aria-label="Ndrysho të preferuarën"
          aria-pressed="${eshteFavorite}">
          ${eshteFavorite ? "♥" : "♡"}
        </button>

        <div class="card__body">
          <span class="card__type">
            ${item.tipi === "loje" ? "🎮 Lojë" : "🎬 Film"}
          </span>

          <h3>${item.titulli}</h3>

          <p>${item.zhanri} • ${item.viti}</p>

          <div class="card__rating">
            ⭐ ${item.vleresimi.toFixed(1)}/10
          </div>
        </div>

      </article>
    `;
  });
}

// ===== FAVORITET =====

function ndryshoFavorite(id) {
  if (favorite.includes(id)) {
    favorite = favorite.filter(item => item !== id);
  } else {
    favorite.push(id);
  }

  localStorage.setItem("favorite", JSON.stringify(favorite));

  shfaqKatalogun();
}

// ===== FILTRIMI =====

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => {
      t.classList.remove("active");
    });

    tab.classList.add("active");
    filtriAktiv = tab.dataset.filter;

    shfaqKatalogun();
  });
});

kerko.addEventListener("input", shfaqKatalogun);
zhanri.addEventListener("change", shfaqKatalogun);
renditja.addEventListener("change", shfaqKatalogun);

shfaqKatalogun();

// ===== MENUJA MOBILE =====

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const hapur = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", hapur);
});

document.querySelectorAll(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== COUNTDOWN =====

function ePremtjaEArdhshme() {
  const tani = new Date();
  const data = new Date(tani);

  const ditet = (5 - tani.getDay() + 7) % 7;

  data.setDate(tani.getDate() + ditet);
  data.setHours(19, 0, 0, 0);

  if (data <= tani) {
    data.setDate(data.getDate() + 7);
  }

  return data;
}

let dataFilmit = ePremtjaEArdhshme();

function countdown() {
  const tani = new Date();

  if (dataFilmit <= tani) {
    dataFilmit = ePremtjaEArdhshme();
  }

  const diferenca = dataFilmit - tani;

  const dite = Math.floor(diferenca / 86400000);
  const ore = Math.floor((diferenca / 3600000) % 24);
  const minuta = Math.floor((diferenca / 60000) % 60);
  const sekonda = Math.floor((diferenca / 1000) % 60);

  document.getElementById("cdDite").textContent =
    String(dite).padStart(2, "0");

  document.getElementById("cdOre").textContent =
    String(ore).padStart(2, "0");

  document.getElementById("cdMin").textContent =
    String(minuta).padStart(2, "0");

  document.getElementById("cdSek").textContent =
    String(sekonda).padStart(2, "0");
}

countdown();
setInterval(countdown, 1000);

// ===== STATISTIKAT =====

function animoCounter(counter) {
  const target = Number(counter.dataset.target);
  const fillimi = performance.now();
  const kohezgjatja = 1500;

  function update(tani) {
    const progresi = Math.min(
      (tani - fillimi) / kohezgjatja, 1
    );

    counter.textContent = Math.floor(target * progresi);

    if (progresi < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animoCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".counter").forEach(counter => {
  counterObserver.observe(counter);
});

// ===== ANIMACIONET GJATË SCROLL =====

document.body.classList.add("js-ready");

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// ===== PROGRAMI JAVOR =====

const programi = [
  { dita: "E Hënë", aktiviteti: "🎮 Free Gaming", pershkrimi: "Lojëra të lira për anëtarët", ora: "16:00" },
  { dita: "E Martë", aktiviteti: "⚽ FC 26", pershkrimi: "Turne futbolli", ora: "17:00" },
  { dita: "E Mërkurë", aktiviteti: "🎯 CS2 Tournament", pershkrimi: "Gara 5 kundër 5", ora: "18:00" },
  { dita: "E Enjte", aktiviteti: "🏎️ Rocket League", pershkrimi: "Turne ekipor", ora: "17:00" },
  { dita: "E Premte", aktiviteti: "🎬 Nata e Filmit", pershkrimi: "Shfaqje filmi në projektor 4K", ora: "19:00" },
  { dita: "E Shtunë", aktiviteti: "🏆 Gaming Championship", pershkrimi: "Kampionati i klubit", ora: "15:00" },
  { dita: "E Diel", aktiviteti: "🍿 Movie Marathon", pershkrimi: "Maratonë filmash", ora: "14:00" }
];

const timeline = document.getElementById("timeline");

programi.forEach(item => {
  timeline.innerHTML += `
    <div class="timeline__item">

      <div class="timeline__day">
        ${item.dita}
      </div>

      <div>
        <h3>${item.aktiviteti}</h3>
        <p>${item.pershkrimi}</p>
      </div>

      <div class="timeline__time">
        ${item.ora}
      </div>

    </div>
  `;
});

// ===== AKTIVITETET NË FORMULAR =====

const aktiviteti = document.getElementById("aktiviteti");

aktiviteti.innerHTML = `
  <option value="">Zgjidh një aktivitet</option>
`;

katalogu.forEach(item => {
  const option = document.createElement("option");

  option.value = item.titulli;
  option.textContent = item.titulli;

  aktiviteti.appendChild(option);
});

// ===== VALIDIMI I FORMULARIT =====

const form = document.getElementById("formRezervimi");

function shfaqGabimin(input, mesazhi) {
  const error = input.parentElement.querySelector(".error");

  if (error) {
    error.textContent = mesazhi;
  }

  input.classList.toggle("invalid", Boolean(mesazhi));
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const emri = document.getElementById("emri");
  const email = document.getElementById("email");
  const data = document.getElementById("data");
  const persona = document.getElementById("persona");
  const mesazhi = document.getElementById("mesazhi");

  let valid = true;

  form.querySelectorAll(".input").forEach(input => {
    shfaqGabimin(input, "");
  });

  if (mesazhi) mesazhi.textContent = "";

  if (emri.value.trim().length < 3) {
    shfaqGabimin(emri, "Shkruaj emrin e plotë.");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.value.trim())) {
    shfaqGabimin(email, "Shkruaj një email valid.");
    valid = false;
  }

  if (aktiviteti.value === "") {
    shfaqGabimin(aktiviteti, "Zgjidh një aktivitet.");
    valid = false;
  }

  if (data) {
    const sot = new Date();
    sot.setHours(0, 0, 0, 0);

    const dataZgjedhur = new Date(data.value + "T00:00:00");

    if (!data.value || dataZgjedhur < sot) {
      shfaqGabimin(data, "Zgjidh një datë valide.");
      valid = false;
    }
  }

  if (persona && (
    Number(persona.value) < 1 ||
    Number(persona.value) > 10 ||
    !Number.isInteger(Number(persona.value))
  )) {
    shfaqGabimin(persona, "Zgjidh nga 1 deri në 10 persona.");
    valid = false;
  }

  if (valid) {
    const rezervimi = {
      emri: emri.value.trim(),
      email: email.value.trim(),
      aktiviteti: aktiviteti.value,
      data: data ? data.value : "",
      persona: persona ? persona.value : "1"
    };

    let rezervimet = [];

    try {
      rezervimet = JSON.parse(
        localStorage.getItem("rezervimet")
      ) || [];

      if (!Array.isArray(rezervimet)) rezervimet = [];
    } catch {
      rezervimet = [];
    }

    rezervimet.push(rezervimi);

    localStorage.setItem(
      "rezervimet",
      JSON.stringify(rezervimet)
    );

    if (mesazhi) {
      mesazhi.textContent =
        "✅ Rezervimi u ruajt me sukses në pajisjen tënde!";
    } else {
      alert("Rezervimi u ruajt me sukses!");
    }

    form.reset();
  }
});
