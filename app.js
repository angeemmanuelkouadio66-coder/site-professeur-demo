const $ = (id) => document.getElementById(id);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dateFr = (d) => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const TYPES = { actualite: "Actualité", conference: "Conférence", evenement: "Événement", discours: "Discours" };

let categorie = "Toutes";

document.title = `${SITE.nom} | Site de démonstration`;
$("nomSite").textContent = SITE.nom;
$("titreHero").textContent = SITE.nom;
$("sousTitre").textContent = SITE.accroche;
if (SITE.photo) $("photo").innerHTML = `<img src="${esc(SITE.photo)}" alt="Portrait de ${esc(SITE.nom)}">`;

$("parcours").innerHTML = PARCOURS.map((p) =>
  `<li><strong>${esc(p.periode)}</strong><h3>${esc(p.titre)}</h3><p>${esc(p.texte)}</p></li>`).join("");

$("listeEngagements").innerHTML = ENGAGEMENTS.map((e) =>
  `<article class="carte"><h3>${esc(e.titre)}</h3><p>${esc(e.texte)}</p></article>`).join("");

function afficherPublications() {
  const noms = ["Toutes", ...new Set(ARTICLES.map((a) => a.categorie))];
  $("filtres").innerHTML = noms
    .map((n) => `<button class="${n === categorie ? "actif" : ""}" data-cat="${esc(n)}">${esc(n)}</button>`).join("");
  $("articles").innerHTML = ARTICLES
    .filter((a) => categorie === "Toutes" || a.categorie === categorie)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => `
      <article class="carte">
        <p class="badge">${esc(a.categorie)}</p>
        <h3>${esc(a.titre)}</h3>
        <p class="date">${dateFr(a.date)}</p>
        <p>${esc(a.resume)}</p>
        <button class="lien" data-lire="${a.id}">Lire l'article</button>
      </article>`).join("");
}

$("listeActualites").innerHTML = [...ACTUALITES]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((a) => `
    <article class="carte">
      <p class="badge">${esc(TYPES[a.type])}</p>
      <h3>${esc(a.titre)}</h3>
      <p class="date">${dateFr(a.date)}${a.lieu ? " · " + esc(a.lieu) : ""}</p>
      <p>${esc(a.texte)}</p>
    </article>`).join("");

$("galerieGrille").innerHTML = GALERIE.map((m) => {
  const contenu = m.fichier
    ? `<img src="${esc(m.fichier)}" alt="${esc(m.titre)}" loading="lazy">`
    : `<span>${m.type === "video" ? "Vidéo" : "Photo"}<br>${esc(m.titre)}</span>`;
  return m.lien
    ? `<a class="tuile" href="${esc(m.lien)}" target="_blank" rel="noopener">${contenu}</a>`
    : `<div class="tuile">${contenu}</div>`;
}).join("");

$("pied").innerHTML = `
  <p>${esc(SITE.nom)} · Site de démonstration</p>
  <p>${SITE.reseaux.filter((r) => r.lien)
    .map((r) => `<a href="${esc(r.lien)}" target="_blank" rel="noopener">${esc(r.nom)}</a>`).join("")}</p>`;

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.cat) { categorie = b.dataset.cat; afficherPublications(); }
  if (b.dataset.lire) {
    const a = ARTICLES.find((x) => x.id === Number(b.dataset.lire));
    $("lecture").innerHTML = `
      <button class="fermer" data-fermer>Fermer</button>
      <p class="badge">${esc(a.categorie)}</p>
      <h2>${esc(a.titre)}</h2>
      <p class="date">${dateFr(a.date)}</p>
      ${a.contenu.map((p) => `<p>${esc(p)}</p>`).join("")}`;
    $("lecture").showModal();
  }
  if (b.hasAttribute("data-fermer")) $("lecture").close();
});

$("formContact").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const corps = `${f.get("message")}\n\nDe : ${f.get("nom")} (${f.get("email")})`;
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(f.get("sujet"))}&body=${encodeURIComponent(corps)}`;
});

afficherPublications();
