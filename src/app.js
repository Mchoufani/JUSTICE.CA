// JUSTICE.CA — le panneau : recherche par sujet, liens officiels.
"use strict";

const TAURI = window.__TAURI__;
const invoke = (cmd, args) => (TAURI ? TAURI.core.invoke(cmd, args) : Promise.resolve());

/** Ouvre un site officiel puis cache le panneau. */
function ouvrir(url) {
  if (TAURI) invoke("ouvrir", { cible: url });
  else window.open(url, "_blank");
}
const cacher = () => invoke("cacher");

// --- recherche ---------------------------------------------------------------
const sansAccents = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const VIDES = new Set(DATA.VIDES);
const motsDe = (s) => sansAccents(s).match(/[a-z0-9]+/g) || [];
const motsQuestion = (q) => motsDe(q).filter((m) => m.length >= 3 && !VIDES.has(m));

/** Meme mot, ou meme debut de mot (ferme / fermeture, fraude / fraudeur). */
function correspond(mot, mots) {
  for (const t of mots) {
    if (t === mot) return true;
    const n = Math.min(t.length, mot.length);
    const k = Math.max(4, n - 1);
    if (n >= 4 && t.slice(0, k) === mot.slice(0, k)) return true;
  }
  return false;
}

const sujets = []; // { nom, desc, url, texte, mots, el }
const titres = []; // provinces : { texte, mots, el }

// --- construction -----------------------------------------------------------
function el(tag, cls, texte) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte != null) e.textContent = texte;
  return e;
}

function bouton(nom, desc, url, cls = "sujet") {
  const b = el("button", cls);
  b.append(el("span", "nom", nom));
  if (desc) b.append(el("small", null, desc));
  b.addEventListener("click", () => ouvrir(url));
  return b;
}

function carteSujets(colonnes) {
  const carte = el("div", "carte");
  carte.style.gridTemplateColumns = `repeat(${colonnes.length}, minmax(0, 1fr))`;
  for (const [titre, couleur, items] of colonnes) {
    const col = el("div", "colonne");
    const h = el("h3", null, titre);
    h.style.color = couleur;
    col.append(h);
    for (const [, nom, desc, action] of items) {
      const b = bouton(nom, desc, action.url);
      const cles = DATA.MOTS[`${nom} | ${desc}`] || DATA.MOTS[nom] || "";
      const texte = sansAccents(`${nom} ${desc} ${cles}`);
      sujets.push({ nom, desc, url: action.url, texte, mots: new Set(motsDe(texte)), motsNom: new Set(motsDe(sansAccents(nom))), el: b });
      col.append(b);
    }
    carte.append(col);
  }
  return carte;
}

function carteProvinces() {
  const carte = el("div", "carte");
  const col = el("div", "colonne provinces");
  for (const [titre, couleur, noms] of DATA.GROUPES) {
    if (titre) {
      const g = el("div", "province-groupe", titre);
      g.style.color = couleur;
      col.append(g);
    }
    for (const nom of noms) {
      const [abr, url] = DATA.PROV[nom];
      const b = bouton(nom, abr, url, "sujet province");
      const texte = sansAccents(nom);
      titres.push({ texte, mots: new Set(motsDe(texte)), el: b });
      col.append(b);
    }
  }
  carte.append(col);
  return carte;
}

function construire() {
  const refs = document.getElementById("refs");
  refs.append(el("span", "titre", "RÉFÉRENCES"));
  for (const [nom, couleur, url, , info] of DATA.REFERENCES) {
    const p = el("button", "puce", nom);
    if (info) p.title = info; // bulle d'info au passage de la souris
    p.style.color = couleur;
    p.addEventListener("click", () => ouvrir(url));
    refs.append(p);
  }

  const zone = document.getElementById("rangees");
  for (const groupes of DATA.RANGEES) {
    const rangee = el("div", "rangee");
    const poids = [];
    for (const [titre, colonnes] of groupes) {
      const g = el("section", "groupe");
      g.append(el("h2", null, titre));
      g.append(colonnes ? carteSujets(colonnes) : carteProvinces());
      poids.push(colonnes ? colonnes.length : 1.6);
      rangee.append(g);
    }
    rangee.style.gridTemplateColumns = poids.map((p) => `minmax(0, ${p}fr)`).join(" ");
    zone.append(rangee);
  }
}

// --- recherche en tapant ----------------------------------------------------
const champ = document.getElementById("q");
const nb = document.getElementById("nb");
const res = document.getElementById("res");
let meilleurs = [];

function afficherResultats(q) {
  res.replaceChildren();
  if (!meilleurs.length) {
    res.append(el("span", "aide", q
      ? "aucun sujet trouvé — Entrée cherche dans les 3 références officielles"
      : "écrivez votre question : les sujets trouvés apparaissent ici, un clic les ouvre"));
    return;
  }
  for (const s of meilleurs) res.append(bouton(s.nom, s.desc, s.url, "resultat"));
}

function chercher() {
  const brut = champ.value.trim();
  const q = sansAccents(brut);
  const mots = [...new Set(motsQuestion(brut))];
  let trouves = 0;

  const notes = [];
  for (const s of sujets) {
    // un mot trouve dans le nom du sujet compte un peu plus que dans les mots caches
    const note = q ? mots.filter((m) => correspond(m, s.mots)).length
      + 0.5 * mots.filter((m) => correspond(m, s.motsNom)).length + (s.texte.includes(q) ? 2 : 0) : 0;
    s.el.classList.toggle("allume", note > 0);
    if (note) { trouves++; notes.push([note, s]); }
  }
  for (const t of titres) {
    const ok = !!q && (t.texte.includes(q) || mots.some((m) => correspond(m, t.mots)));
    t.el.classList.toggle("allume", ok);
    trouves += ok;
  }
  notes.sort((a, b) => b[0] - a[0]); // tri stable : l'ordre du tableau departage
  meilleurs = notes.slice(0, 8).map(([, s]) => s);

  nb.textContent = q ? (trouves ? `${trouves} sujet(s)` : "aucun sujet") : "";
  nb.classList.toggle("vide", !trouves);
  afficherResultats(q);
}

/** Entree : ouvre le meilleur sujet ; sinon cherche dans les references officielles. */
function valider() {
  const q = champ.value.trim();
  if (!q) return;
  if (meilleurs.length) return ouvrir(meilleurs[0].url);
  for (const [, , , modele] of DATA.REFERENCES) {
    const url = modele.replace("{q}", encodeURIComponent(q));
    if (TAURI) invoke("ouvrir_sans_cacher", { cible: url });
    else window.open(url, "_blank");
  }
  cacher();
}

// --- hauteur de la fenetre ----------------------------------------------------
function envoyerHauteur() {
  invoke("ajuster", { hauteur: Math.ceil(document.body.getBoundingClientRect().height) });
}

function remettreAZero() {
  champ.value = "";
  chercher();
  champ.focus();
}

construire();
chercher();
champ.addEventListener("input", chercher);
champ.addEventListener("keydown", (e) => { if (e.key === "Enter") valider(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cacher(); });
document.getElementById("fermer").addEventListener("click", cacher);
document.getElementById("quitter").addEventListener("click", () => invoke("quitter"));
document.addEventListener("contextmenu", (e) => e.preventDefault());

new ResizeObserver(envoyerHauteur).observe(document.body);
if (TAURI) TAURI.event.listen("panneau-montre", remettreAZero);
champ.focus();
