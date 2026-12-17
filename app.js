const places = {
  kyoto: {name:"Киото", country:"ЯПОНИЯ", subtitle:"Традиции и тишина", description:"Город, в котором древние храмы, тихие сады и узкие улочки соседствуют с современной жизнью. Лучшее время для прогулок — раннее утро и сезон цветения сакуры.", duration:"4–5 дней", season:"Март — май", cls:"photo-kyoto"},
  dolomites: {name:"Доломиты", country:"ИТАЛИЯ", subtitle:"Горы и свобода", description:"Горный регион с выразительными скальными вершинами, альпийскими озёрами и маршрутами для пеших прогулок. Здесь особенно ценны заранее спланированные треки и погода.", duration:"5–7 дней", season:"Июнь — сентябрь", cls:"photo-dolomites"},
  amalfi: {name:"Амальфи", country:"ИТАЛИЯ", subtitle:"Побережье и солнце", description:"Средиземноморское побережье с небольшими городами, террасами над морем и извилистыми дорогами. Удобно исследовать его, сочетая поездки на пароме и пешие прогулки.", duration:"3–4 дня", season:"Май — сентябрь", cls:"photo-amalfi"}
};
const content = document.querySelector("#content");
const status = document.querySelector("#apiStatus");
const supportsVT = typeof document.startViewTransition === "function";
status.textContent = supportsVT ? "✓ View Transitions API доступен" : "Режим без анимации (fallback)";
status.style.color = supportsVT ? "#9bd5ad" : "#e4c18b";

function changeView(update) {
  // Важно: изменение DOM выполняется в callback API.
  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => update());
}

function showHome(filter = "all") {
  changeView(() => {
    content.innerHTML = `
      <div class="grid" id="grid">
        ${Object.entries(places).map(([id,p],i) => `
          <article class="trip-card" data-category="${i===0?'city':i===1?'nature':'sea'}">
            <button class="card-button" data-open="${id}" aria-label="Подробнее: ${p.name}">
              <div class="photo ${p.cls}" style="view-transition-name: photo-${id}"><span>0${i+1} / ${p.country}</span></div>
              <div class="card-copy"><div><h2>${p.name}</h2><p>${p.subtitle}</p></div><b>↗</b></div>
            </button>
          </article>`).join("")}
      </div>`;
    applyFilter(filter);
  });
}

function showDetail(id) {
  const p = places[id];
  if (!p) return;
  changeView(() => {
    content.innerHTML = `
      <section class="detail">
        <div class="detail-photo ${p.cls}" style="view-transition-name: photo-${id}" role="img" aria-label="${p.name}"></div>
        <div>
          <button class="back" id="backButton">← Все направления</button>
          <p class="country">${p.country}</p>
          <h2>${p.name}</h2>
          <p>${p.description}</p>
          <div class="info"><span>◷ ${p.duration}</span><span>✦ ${p.season}</span></div>
          <button class="cta" id="saveButton">Добавить в планы</button>
          <p id="saveMessage" aria-live="polite"></p>
        </div>
      </section>`;
  });
}

function applyFilter(filter) {
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
  document.querySelectorAll(".trip-card").forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
}

document.addEventListener("click", e => {
  const open = e.target.closest("[data-open]");
  if (open) showDetail(open.dataset.open);
  if (e.target.closest("#backButton")) showHome();
  const filter = e.target.closest("[data-filter]");
  if (filter) changeView(() => applyFilter(filter.dataset.filter));
  if (e.target.closest("#saveButton")) {
    const msg = document.querySelector("#saveMessage");
    if (msg) msg.textContent = "Направление добавлено в ваши учебные планы!";
  }
});
document.querySelector("#homeLink").addEventListener("click", e => { e.preventDefault(); showHome(); });
