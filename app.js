/**
 * CONFIGURATION DE L'APPLICATION AIPE FERRIÈRES-EN-BRIE (V10)
 * URL /exec de votre déploiement Google Apps Script :
 */
const API_URL = "https://script.google.com/macros/s/AKfycbyOkbHVL8dKjeQKUttSy2OkCkTk3JqhG_TiiD6cYV9a3fkso3_DDkYyjWUxMgIcS1AdCw/exec";

const HELLOASSO_URL = "https://www.helloasso.com/associations/liste-independante-de-parents-d-eleves-de-primaire-et-maternelle-de-ferrieres-en-brie/adhesions/bulletin-d-adhesion";

const DEFAULT_CONSEIL_MOIS = "Écrans et sommeil : privilégiez un temps calme sans écran au moins 45 minutes avant le coucher pour favoriser l'endormissement et la concentration en classe.";

// Vacances scolaires Zone C (2026-2027) & Jours fériés français
const VACANCES_ZONE_C = [
  { start: "2026-10-17", end: "2026-11-01", label: "Vacances de la Toussaint (Zone C)" },
  { start: "2026-12-19", end: "2027-01-03", label: "Vacances de Noël (Zone C)" },
  { start: "2027-02-06", end: "2027-02-21", label: "Vacances d'Hiver (Zone C)" },
  { start: "2027-04-03", end: "2027-04-18", label: "Vacances de Printemps (Zone C)" },
  { start: "2027-07-03", end: "2027-08-31", label: "Vacances d'Été (Zone C)" }
];

const JOURS_FERIES = {
  "2026-11-01": "Toussaint",
  "2026-11-11": "Armistice 1918",
  "2026-12-25": "Jour de Noël",
  "2027-01-01": "Jour de l'An",
  "2027-03-29": "Lundi de Pâques",
  "2027-05-01": "Fête du Travail",
  "2027-05-06": "Ascension",
  "2027-05-07": "Pont de l'Ascension (sans classe)",
  "2027-05-08": "Victoire 1945",
  "2027-05-17": "Lundi de Pentecôte",
  "2027-07-14": "Fête Nationale",
  "2027-08-15": "Assomption"
};

// Données initiales de repli (affichées brièvement pendant la synchronisation avec Google Sheets)
const DEMO_DATA = {
  conseilMois: DEFAULT_CONSEIL_MOIS,
  menuSemaine: {
    titre: "",
    imageUrl: "",
    dateMaj: ""
  },
  actualites: [
    {
      ID: "1",
      Titre: "Menus de la cantine scolaire",
      Contenu: "Retrouvez chaque semaine les menus de la restauration scolaire du groupe scolaire de la Taffarette dans l'onglet Menu et sur notre page Instagram @aipe.77164.",
      Categorie: "Cantine / Menus",
      Date_Publication: "2026-12-07",
      Auteur_RPE: "Équipe AIPE",
      Statut: "Actif"
    }
  ],
  agenda: [
    {
      ID: "1",
      Titre: "Conseil d'école - 2ème trimestre",
      Date: "2027-02-02",
      Date_Fin: "2027-02-02",
      Heure: "18:00",
      Heure_Fin: "20:00",
      Lieu: "Groupe scolaire de la Taffarette",
      Ecole: "Les deux",
      Description: "Bilan pédagogique du trimestre, projets de sorties scolaires et questions des familles.",
      Modalites: "Transmettez vos questions via l'onglet Échanges avant la séance.",
      Statut: "Actif",
      Auteur_RPE: "Équipe AIPE"
    }
  ],
  prevention: [
    {
      ID: "1",
      Theme: "Harcèlement",
      Niveau: "Tous niveaux",
      Titre_Fiche: "Repérer les signaux faibles et ouvrir le dialogue",
      Contenu_Adulte_Enfant: "Un enfant victime de moqueries répétées ou d'isolement n'ose pas toujours en parler spontanément. Privilégiez des questions ouvertes et alertez rapidement l'enseignant ou les RPE en cas de doute.",
      Ressource_Livre_Lien: "Numéro national d'aide : 3018 (gratuit, anonyme et confidentiel)",
      Statut: "Actif",
      Auteur_RPE: "Équipe AIPE"
    },
    {
      ID: "2",
      Theme: "Écrans & Numérique",
      Niveau: "Elementaire",
      Titre_Fiche: "Les 4 repères essentiels autour des écrans",
      Contenu_Adulte_Enfant: "1. Pas d'écran le matin avant l'école.\n2. Pas d'écran pendant les repas.\n3. Pas d'écran dans la chambre.\n4. Pas d'écran avant de dormir.",
      Ressource_Livre_Lien: "Campagne 3-6-9-12 — Apprivoiser les écrans",
      Statut: "Actif",
      Auteur_RPE: "Équipe AIPE"
    }
  ],
  faq: [],
  ecoles: [
    {
      ID: "1",
      Etablissement: "Groupe scolaire de la Taffarette (Maternelle & Élémentaire)",
      Adresse: "Ferrières-en-Brie (77164)",
      Telephone: "06 19 86 66 99 (Contact AIPE)",
      Email: "aipe.ferrieres@gmail.com",
      Horaires: "Lundi, mardi, jeudi, vendredi : 8h30 - 11h30 / 13h30 - 16h30",
      Infos_Utiles: "Accueil périscolaire matin et soir géré par la commune.",
      Contacts_Institutionnels: "Mairie de Ferrières-en-Brie — Portail Famille"
    }
  ],
  rpe: [
    {
      ID: "1",
      Prenom_Nom: "Équipe des Parents Élus AIPE",
      Role: "Représentants titulaires et suppléants",
      Ecole_Rattachement: "Maternelle & Élémentaire de la Taffarette",
      Presentation: "Parents bénévoles engagés depuis 1989 pour faire le lien entre les familles, les équipes enseignantes et la mairie.",
      Contact_Email: "aipe.ferrieres@gmail.com",
      Missions_Projets: "Conseils d'école, commissions restauration, carnaval, fête des écoles, cadeaux GS & CM2.",
      Statut: "Actif",
      Photo_Url: ""
    }
  ]
};

let appData = JSON.parse(JSON.stringify(DEMO_DATA));
let adminSession = null;
let adminDashboardData = null;
let currentAdminTab = "questions";
let currentAgendaFilter = "Tous";
let currentPrevTheme = "Tous";
let calViewDate = new Date();
let selectedDateStr = new Date().toISOString().slice(0, 10);
let agendaAddCollapsed = true;
let isSubmittingAgendaEvent = false;
let uploadedPrevImages = [];

// ================= INITIALISATION =================
document.addEventListener("DOMContentLoaded", () => {
  initPasteZones();
  renderAll();
  if (API_URL) {
    fetchPublicData();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closePreventionBubble();
    closeEventBubble();
    closeAdminLoginModal();
  }
});

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function navigateTo(target) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  const targetSec = document.getElementById("sec-" + target);
  if (targetSec) targetSec.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === target);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================= NORMALISATION DATES & HEURES AGENDA =================
function normalizeEventRecord(ev) {
  const clean = { ...ev };
  const d1 = String(clean.Date || "").slice(0, 10);
  let d2 = String(clean.Date_Fin || "").slice(0, 10);
  if (!d2 || d2.startsWith("1899") || d2.startsWith("1900") || d2 < d1) {
    d2 = d1;
  }
  clean.Date = d1;
  clean.Date_Fin = d2;

  let hStart = String(clean.Heure || "").trim();
  if (hStart.startsWith("1899") || hStart.startsWith("1900")) hStart = "";
  clean.Heure = hStart;

  let hEnd = String(clean.Heure_Fin || "").trim();
  if (hEnd.startsWith("1899") || hEnd.startsWith("1900")) hEnd = "";
  clean.Heure_Fin = hEnd;

  return clean;
}

function formatIsoFr(iso) {
  if (!iso || iso.length < 10) return iso || "";
  const p = iso.slice(0, 10).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

function formatEventDateRange(ev) {
  const norm = normalizeEventRecord(ev);
  if (norm.Date_Fin && norm.Date_Fin !== norm.Date && norm.Date_Fin > norm.Date) {
    return `Du ${formatIsoFr(norm.Date)} au ${formatIsoFr(norm.Date_Fin)}`;
  }
  return formatIsoFr(norm.Date);
}

function formatEventTimeSpan(ev) {
  const norm = normalizeEventRecord(ev);
  if (norm.Heure && norm.Heure_Fin && norm.Heure_Fin !== norm.Heure) {
    return `de ${norm.Heure} à ${norm.Heure_Fin}`;
  }
  if (norm.Heure) {
    return `à ${norm.Heure}`;
  }
  return "";
}

function formatEventDateTimeLine(ev) {
  const rangeStr = formatEventDateRange(ev);
  const timeStr = formatEventTimeSpan(ev);
  return timeStr ? `${rangeStr} ${timeStr}` : rangeStr;
}

function getEcoleBadge(ecole) {
  if (ecole === "Maternelle") return `<span class="badge badge-mat">Maternelle</span>`;
  if (ecole === "Elementaire") return `<span class="badge badge-elem">Élémentaire</span>`;
  return `<span class="badge badge-both">Les deux écoles</span>`;
}

// ================= CHARGEMENT DONNÉES API =================
function applyPublicPayload(json) {
  if (!json) return;
  appData = {
    ...appData,
    ...json,
    agenda: (json.agenda || []).map(normalizeEventRecord),
    conseilMois: (json.conseilMois && json.conseilMois.trim()) ? json.conseilMois : (appData.conseilMois || DEFAULT_CONSEIL_MOIS),
    menuSemaine: json.menuSemaine || appData.menuSemaine || { titre: "", imageUrl: "", dateMaj: "" }
  };
  renderAll();
}

async function fetchPublicData() {
  if (!API_URL) return;
  try {
    const res = await fetch(`${API_URL}?action=getPublicData`);
    const json = await res.json();
    if (json.status === "success") {
      applyPublicPayload(json);
    }
  } catch (e) {
    console.warn("Mode hors-ligne ou démonstration actif.");
  }
}

function renderAll() {
  updateAdminVisibility();
  renderHome();
  renderEquipe();
  renderMenuSemaine();
  renderCalendarGrid();
  renderAgenda();
  renderPrevention();
  renderEchanges();
}

function updateAdminVisibility() {
  const isAdm = Boolean(adminSession);
  const headerBtn = document.getElementById("btn-admin-header");
  if (headerBtn) {
    headerBtn.textContent = isAdm ? `🔓 ${adminSession.nomAffiche}` : "🔒 RPE";
    headerBtn.classList.toggle("connected", isAdm);
  }
  const editConseilBtn = document.getElementById("btn-edit-conseil-home");
  if (editConseilBtn) editConseilBtn.classList.toggle("hidden", !isAdm);

  const addActuBtn = document.getElementById("btn-home-add-actu");
  if (addActuBtn) addActuBtn.classList.toggle("hidden", !isAdm);

  const addEquipeBtn = document.getElementById("btn-equipe-quick-add");
  if (addEquipeBtn) addEquipeBtn.classList.toggle("hidden", !isAdm);

  const editMenuBtn = document.getElementById("btn-menu-quick-edit");
  if (editMenuBtn) editMenuBtn.classList.toggle("hidden", !isAdm);

  const addPrevBtn = document.getElementById("btn-prev-quick-add");
  if (addPrevBtn) addPrevBtn.classList.toggle("hidden", !isAdm);
}

// ================= 1. RENDU ACCUEIL =================
function renderHome() {
  const conseilEl = document.getElementById("home-conseil-text");
  if (conseilEl) {
    conseilEl.textContent = appData.conseilMois || DEFAULT_CONSEIL_MOIS;
  }

  const evContainer = document.getElementById("home-events-list");
  const events = (appData.agenda || []).slice(0, 3);
  evContainer.innerHTML = events.length ? events.map(ev => `
    <div class="card event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.85rem; color:var(--primary-dark); font-weight:600;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu)}
      </p>
    </div>
  `).join("") : `<p style="color:var(--text-muted); font-size:0.9rem;">Aucun événement programmé prochainement.</p>`;

  const actusContainer = document.getElementById("home-actus-list");
  const actus = appData.actualites || [];
  actusContainer.innerHTML = actus.length ? actus.map(a => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(a.Titre)}</span>
        <span class="badge badge-mat">${escapeHtml(a.Categorie || "Info")}</span>
      </div>
      <p style="font-size:0.9rem; white-space:pre-line; margin-bottom:8px;">${escapeHtml(a.Contenu)}</p>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
        <span style="font-size:0.76rem; color:var(--text-muted);">Publié le ${escapeHtml(formatIsoFr(a.Date_Publication || a.Date_Pub || ""))}</span>
        ${adminSession ? `
          <div class="admin-actions" style="margin-top:0;">
            <button type="button" class="btn-edit" onclick="editHomeActu('${escapeAttr(a.ID)}')">✏️ Modifier</button>
            <button type="button" class="btn-del" onclick="deleteHomeActu('${escapeAttr(a.ID)}')">🗑️ Supprimer</button>
          </div>
        ` : ""}
      </div>
    </div>
  `).join("") : `<div class="card"><p>Aucune actualité publiée pour le moment.</p></div>`;
}

function toggleEditConseilHome(forceState) {
  const ed = document.getElementById("home-conseil-editor");
  const inp = document.getElementById("home-conseil-input");
  const show = forceState !== undefined ? forceState : ed.classList.contains("hidden");
  if (show) {
    inp.value = appData.conseilMois || DEFAULT_CONSEIL_MOIS;
    ed.classList.remove("hidden");
  } else {
    ed.classList.add("hidden");
  }
}

async function saveConseilFromHome() {
  if (!adminSession) return;
  const texte = document.getElementById("home-conseil-input").value.trim();
  if (!texte) return;
  appData.conseilMois = texte;
  toggleEditConseilHome(false);
  renderHome();
  if (!API_URL) return;
  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "updateConseilMois",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      texte
    })
  });
}

function openQuickAddActu() {
  document.getElementById("home-actu-form-title").textContent = "➕ Publier une actualité";
  document.getElementById("home-actu-id").value = "";
  document.getElementById("home-actu-titre").value = "";
  document.getElementById("home-actu-contenu").value = "";
  document.getElementById("home-quick-actu-box").classList.remove("hidden");
}

function editHomeActu(id) {
  const a = (appData.actualites || []).find(item => String(item.ID) === String(id));
  if (!a) return;
  document.getElementById("home-actu-form-title").textContent = "✏️ Modifier l'actualité";
  document.getElementById("home-actu-id").value = a.ID;
  document.getElementById("home-actu-titre").value = a.Titre;
  document.getElementById("home-actu-cat").value = a.Categorie || "Info";
  document.getElementById("home-actu-contenu").value = a.Contenu;
  document.getElementById("home-quick-actu-box").classList.remove("hidden");
}

function closeHomeActuBox() {
  document.getElementById("home-quick-actu-box").classList.add("hidden");
}

async function submitHomeActu(e) {
  e.preventDefault();
  if (!adminSession) return;
  const btn = document.getElementById("home-actu-submit-btn");
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "⏳ Enregistrement...";

  const id = document.getElementById("home-actu-id").value;
  const item = {
    Titre: document.getElementById("home-actu-titre").value,
    Categorie: document.getElementById("home-actu-cat").value,
    Contenu: document.getElementById("home-actu-contenu").value
  };

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Actualites", id ? "edit" : "add", id || null, item);
      closeHomeActuBox();
      renderAll();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: id ? "editItem" : "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Actualites",
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      closeHomeActuBox();
      if (json.publicData) applyPublicPayload(json.publicData);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Enregistrer";
  }
}

async function deleteHomeActu(id) {
  if (!adminSession || !confirm("Supprimer cette actualité ?")) return;
  if (!API_URL) {
    syncLocalDemoAfterChange("Actualites", "delete", id, null);
    renderAll();
    return;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "deleteItem",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table: "Actualites",
      id
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    if (json.publicData) applyPublicPayload(json.publicData);
  }
}

// ================= 2. L'ÉQUIPE (ONGLET INDÉPENDANT + PHOTO D'IDENTITÉ) =================
function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "👤";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderEquipe() {
  const rpeEl = document.getElementById("rpe-list");
  if (!rpeEl) return;
  const rpes = appData.rpe || [];

  rpeEl.innerHTML = rpes.length ? rpes.map(r => {
    const hasPhoto = Boolean(r.Photo_Url && String(r.Photo_Url).trim());
    const avatarHtml = hasPhoto
      ? `<img src="${escapeAttr(r.Photo_Url)}" alt="Photo de ${escapeAttr(r.Prenom_Nom)}" class="rpe-id-photo">`
      : `<div class="rpe-id-photo placeholder" aria-hidden="true">${escapeHtml(getInitials(r.Prenom_Nom))}</div>`;

    return `
      <div class="member-card">
        <div>
          <div class="member-top">
            ${avatarHtml}
            <div class="member-info">
              <div class="member-name">${escapeHtml(r.Prenom_Nom)}</div>
              <span class="badge badge-mat">${escapeHtml(r.Role || "Parent élu")}</span>
              ${r.Ecole_Rattachement ? `<div class="member-ecole">🏫 ${escapeHtml(r.Ecole_Rattachement)}</div>` : ""}
            </div>
          </div>
          ${r.Presentation ? `<p class="member-desc">${escapeHtml(r.Presentation)}</p>` : ""}
          ${r.Missions_Projets ? `<div class="member-missions">🎯 <strong>Missions :</strong> ${escapeHtml(r.Missions_Projets)}</div>` : ""}
        </div>

        ${adminSession ? `
          <div class="admin-actions" style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border);">
            <button type="button" class="btn-edit" onclick="openEquipeQuickForm('${escapeAttr(r.ID)}')">✏️ Modifier</button>
            <button type="button" class="btn-del" onclick="deleteEquipeMember('${escapeAttr(r.ID)}')">🗑️ Supprimer</button>
          </div>
        ` : ""}
      </div>
    `;
  }).join("") : `<div class="card"><p>Aucun membre enregistré pour le moment.</p></div>`;
}

function updateEquipePhotoPreview(url) {
  const box = document.getElementById("equipe-photo-preview-box");
  const clearBtn = document.getElementById("btn-clear-rpe-photo");
  if (!box) return;
  if (url && url.trim()) {
    box.outerHTML = `<img id="equipe-photo-preview-box" src="${escapeAttr(url)}" alt="Aperçu photo" class="rpe-id-photo">`;
    if (clearBtn) clearBtn.classList.remove("hidden");
  } else {
    box.outerHTML = `<div id="equipe-photo-preview-box" class="rpe-id-photo placeholder">👤</div>`;
    if (clearBtn) clearBtn.classList.add("hidden");
  }
}

function clearRpePhotoField() {
  document.getElementById("equipe-photo-url").value = "";
  updateEquipePhotoPreview("");
}

function openEquipeQuickForm(id) {
  const box = document.getElementById("equipe-quick-box");
  const pool = (adminDashboardData && adminDashboardData.rpe) ? adminDashboardData.rpe : (appData.rpe || []);
  const m = id ? pool.find(item => String(item.ID) === String(id)) : null;

  document.getElementById("equipe-form-title").textContent = m ? "✏️ Modifier un membre de l'équipe" : "➕ Ajouter un membre de l'équipe";
  document.getElementById("equipe-edit-id").value = m ? m.ID : "";
  document.getElementById("equipe-nom").value = m ? (m.Prenom_Nom || "") : "";
  document.getElementById("equipe-role").value = m ? (m.Role || "") : "";
  document.getElementById("equipe-ecole").value = m ? (m.Ecole_Rattachement || "Maternelle & Élémentaire de la Taffarette") : "Maternelle & Élémentaire de la Taffarette";
  document.getElementById("equipe-email").value = m ? (m.Contact_Email || "") : "";
  document.getElementById("equipe-pres").value = m ? (m.Presentation || "") : "";
  document.getElementById("equipe-missions").value = m ? (m.Missions_Projets || "") : "";
  const photoUrl = m ? (m.Photo_Url || "") : "";
  document.getElementById("equipe-photo-url").value = photoUrl;
  updateEquipePhotoPreview(photoUrl);

  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeEquipeQuickForm() {
  document.getElementById("equipe-quick-box").classList.add("hidden");
}

async function uploadImageToDriveEndpoint(actionName, file, dataUrl, statusCallback) {
  if (!API_URL || !adminSession) {
    return dataUrl;
  }
  if (statusCallback) statusCallback("⏳ Envoi de l'image vers Google Drive...");
  const base64Data = dataUrl.split(",")[1];
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: actionName,
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      fileName: actionName + "_" + Date.now() + ".png",
      mimeType: file.type || "image/png",
      base64Data
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    return json.imageUrl;
  }
  alert("❌ " + (json.message || "Erreur lors de l'envoi de l'image."));
  return null;
}

function handleRpePhotoFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    const url = await uploadImageToDriveEndpoint("uploadRpePhoto", file, ev.target.result);
    if (url) {
      document.getElementById("equipe-photo-url").value = url;
      updateEquipePhotoPreview(url);
    }
  };
  reader.readAsDataURL(file);
}

async function submitEquipeQuickForm(e) {
  e.preventDefault();
  if (!adminSession) return;
  const btn = document.getElementById("equipe-submit-btn");
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "⏳ Enregistrement...";

  const id = document.getElementById("equipe-edit-id").value;
  const item = {
    Prenom_Nom: document.getElementById("equipe-nom").value,
    Role: document.getElementById("equipe-role").value,
    Ecole_Rattachement: document.getElementById("equipe-ecole").value,
    Contact_Email: document.getElementById("equipe-email").value,
    Presentation: document.getElementById("equipe-pres").value,
    Missions_Projets: document.getElementById("equipe-missions").value,
    Photo_Url: document.getElementById("equipe-photo-url").value
  };

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("RPE", id ? "edit" : "add", id || null, item);
      closeEquipeQuickForm();
      renderAll();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: id ? "editItem" : "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "RPE",
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      closeEquipeQuickForm();
      if (json.publicData) applyPublicPayload(json.publicData);
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Enregistrer le membre";
  }
}

async function deleteEquipeMember(id) {
  if (!adminSession || !confirm("Supprimer ce membre de l'équipe ?")) return;
  if (!API_URL) {
    syncLocalDemoAfterChange("RPE", "delete", id, null);
    renderAll();
    return;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "deleteItem",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table: "RPE",
      id
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    if (json.publicData) applyPublicPayload(json.publicData);
  }
}

// ================= 3. MENU DE LA SEMAINE (COPIER-COLLER IMAGE) =================
function renderMenuSemaine() {
  const container = document.getElementById("menu-display-container");
  if (!container) return;
  const menu = appData.menuSemaine || {};

  if (menu.imageUrl && menu.imageUrl.trim()) {
    container.innerHTML = `
      <div class="menu-sheet-card">
        ${menu.titre ? `<div class="menu-week-banner">📅 ${escapeHtml(menu.titre)}</div>` : ""}
        <a href="${escapeAttr(menu.imageUrl)}" target="_blank" rel="noopener noreferrer" title="Ouvrir l'image en plein écran">
          <img src="${escapeAttr(menu.imageUrl)}" alt="Menu de la cantine scolaire" class="menu-poster-img">
        </a>
        <p style="font-size:0.78rem; color:var(--primary-dark); font-weight:700; margin-top:8px;">
          🔍 Touchez l'image pour l'agrandir en plein écran
        </p>
        ${menu.dateMaj ? `<p class="menu-meta-date">${escapeHtml(menu.dateMaj)}</p>` : ""}
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="card" style="text-align:center; padding:24px 16px;">
        <div style="font-size:2.2rem; margin-bottom:8px;">🍽️</div>
        <h3 style="color:var(--primary-dark); margin-bottom:6px;">Menu de la semaine à venir</h3>
        <p style="font-size:0.88rem; color:var(--text-muted);">
          Le visuel du menu de cette semaine n'a pas encore été publié. Vous pouvez consulter les menus sur notre page Instagram ou sur SoHappy ci-dessous.
        </p>
      </div>
    `;
  }
}

function toggleMenuEditor(forceState) {
  const box = document.getElementById("menu-rpe-editor");
  const show = forceState !== undefined ? forceState : box.classList.contains("hidden");
  box.classList.toggle("hidden", !show);
  if (show) {
    const menu = appData.menuSemaine || {};
    document.getElementById("menu-titre-input").value = menu.titre || "";
    document.getElementById("menu-image-url-input").value = menu.imageUrl || "";
    const prev = document.getElementById("menu-editor-preview");
    prev.innerHTML = menu.imageUrl
      ? `<img src="${escapeAttr(menu.imageUrl)}" alt="Aperçu menu" style="max-width:240px; border-radius:10px; border:1px solid var(--border);">`
      : "";
  }
}

function handleMenuFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    const prev = document.getElementById("menu-editor-preview");
    prev.innerHTML = `<p style="font-size:0.84rem; color:var(--primary-dark); font-weight:700;">⏳ Envoi du menu vers Google Drive...</p>`;
    const url = await uploadImageToDriveEndpoint("uploadMenuImage", file, ev.target.result);
    if (url) {
      document.getElementById("menu-image-url-input").value = url;
      prev.innerHTML = `<img src="${escapeAttr(url)}" alt="Aperçu menu" style="max-width:240px; border-radius:10px; border:1px solid var(--border);">`;
    } else {
      prev.innerHTML = "";
    }
  };
  reader.readAsDataURL(file);
}

async function submitMenuSemaine(e) {
  e.preventDefault();
  if (!adminSession) return;
  const titre = document.getElementById("menu-titre-input").value.trim();
  const imageUrl = document.getElementById("menu-image-url-input").value.trim();
  if (!imageUrl) {
    alert("⚠️ Merci de coller (Ctrl+V) ou de sélectionner l'image du menu avant de publier.");
    return;
  }

  const btn = document.getElementById("btn-save-menu");
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "⏳ Publication...";

  try {
    if (!API_URL) {
      appData.menuSemaine = { titre, imageUrl, dateMaj: "Mis à jour en mode démo" };
      toggleMenuEditor(false);
      renderMenuSemaine();
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveMenuSemaine",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        titre,
        imageUrl
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      toggleMenuEditor(false);
      if (json.publicData) applyPublicPayload(json.publicData);
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Publier ce menu";
  }
}

// Initialisation unifiée des 3 zones de copier-coller (Prévention, Menu, Photo d'identité Équipe)
function initPasteZones() {
  // 1. Zone Prévention
  const prevZone = document.getElementById("prev-paste-zone");
  if (prevZone) {
    prevZone.addEventListener("paste", e => {
      const items = (e.clipboardData || e.originalEvent.clipboardData).items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          const reader = new FileReader();
          reader.onload = async ev => {
            prevZone.innerHTML = "⏳ Envoi de l'image vers Google Drive...";
            const url = await uploadImageToDriveEndpoint("uploadPreventionImage", file, ev.target.result);
            prevZone.innerHTML = "📋 Cliquez ici puis faites <strong>Ctrl+V</strong> pour coller une autre image";
            if (url) {
              uploadedPrevImages.push(url);
              document.getElementById("prev-images-drive-input").value = uploadedPrevImages.join(",");
              document.getElementById("prev-paste-preview").innerHTML += `<div class="paste-thumb-wrap"><img src="${escapeAttr(url)}" alt="Aperçu"></div>`;
            }
          };
          reader.readAsDataURL(file);
        }
      }
    });
  }

  // 2. Zone Menu hebdomadaire
  const menuZone = document.getElementById("menu-paste-zone");
  if (menuZone) {
    menuZone.addEventListener("paste", e => {
      const items = (e.clipboardData || e.originalEvent.clipboardData).items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          const reader = new FileReader();
          reader.onload = async ev => {
            const prev = document.getElementById("menu-editor-preview");
            prev.innerHTML = `<p style="font-size:0.84rem; color:var(--primary-dark); font-weight:700;">⏳ Envoi du menu vers Google Drive...</p>`;
            const url = await uploadImageToDriveEndpoint("uploadMenuImage", file, ev.target.result);
            if (url) {
              document.getElementById("menu-image-url-input").value = url;
              prev.innerHTML = `<img src="${escapeAttr(url)}" alt="Aperçu menu" style="max-width:240px; border-radius:10px; border:1px solid var(--border);">`;
            } else {
              prev.innerHTML = "";
            }
          };
          reader.readAsDataURL(file);
        }
      }
    });
  }

  // 3. Zone Photo d'identité Équipe RPE
  const equipeZone = document.getElementById("equipe-paste-zone");
  if (equipeZone) {
    equipeZone.addEventListener("paste", e => {
      const items = (e.clipboardData || e.originalEvent.clipboardData).items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          const reader = new FileReader();
          reader.onload = async ev => {
            const url = await uploadImageToDriveEndpoint("uploadRpePhoto", file, ev.target.result);
            if (url) {
              document.getElementById("equipe-photo-url").value = url;
              updateEquipePhotoPreview(url);
            }
          };
          reader.readAsDataURL(file);
        }
      }
    });
  }
}

// ================= 4. CALENDRIER & AGENDA =================
function formatIsoDate(year, month, day) {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function getVacationForDate(isoStr) {
  return VACANCES_ZONE_C.find(v => isoStr >= v.start && isoStr <= v.end) || null;
}

function getHolidayForDate(isoStr) {
  return JOURS_FERIES[isoStr] || null;
}

function isEventOnDate(ev, isoStr) {
  const norm = normalizeEventRecord(ev);
  if (!norm.Date) return false;
  return isoStr >= norm.Date && isoStr <= norm.Date_Fin;
}

function changeCalendarMonth(delta) {
  calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + delta, 1);
  renderCalendarGrid();
}

function selectCalendarDay(isoStr) {
  selectedDateStr = isoStr;
  renderCalendarGrid();
}

function getEventPillClass(ecole) {
  if (ecole === "Maternelle") return "ev-mat";
  if (ecole === "Elementaire") return "ev-elem";
  return "ev-both";
}

function renderCalendarGrid() {
  const labelEl = document.getElementById("cal-month-label");
  const gridEl = document.getElementById("cal-days-grid");
  if (!labelEl || !gridEl) return;

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  labelEl.textContent = calViewDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  const firstDayJs = new Date(year, month, 1).getDay();
  const startOffset = (firstDayJs + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = new Date().toISOString().slice(0, 10);

  const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const slots = [];
  for (let i = 0; i < totalSlots; i++) {
    const dayNum = i - startOffset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      slots.push(null);
    } else {
      slots.push({
        day: dayNum,
        iso: formatIsoDate(year, month, dayNum),
        lanes: []
      });
    }
  }

  const events = (appData.agenda || [])
    .map(normalizeEventRecord)
    .sort((a, b) => {
      const durA = (new Date(a.Date_Fin) - new Date(a.Date));
      const durB = (new Date(b.Date_Fin) - new Date(b.Date));
      if (durB !== durA) return durB - durA;
      return String(a.Date).localeCompare(String(b.Date));
    });

  for (let weekStart = 0; weekStart < slots.length; weekStart += 7) {
    const weekSlots = slots.slice(weekStart, weekStart + 7);
    const validDays = weekSlots.filter(Boolean);
    if (!validDays.length) continue;

    const weekFirstIso = validDays[0].iso;
    const weekLastIso = validDays[validDays.length - 1].iso;
    const weekEvents = events.filter(ev => ev.Date <= weekLastIso && ev.Date_Fin >= weekFirstIso);

    weekEvents.forEach(ev => {
      const coveredIndices = [];
      weekSlots.forEach((slot, idx) => {
        if (slot && slot.iso >= ev.Date && slot.iso <= ev.Date_Fin) {
          coveredIndices.push(idx);
        }
      });
      if (!coveredIndices.length) return;

      let laneIdx = 0;
      while (coveredIndices.some(idx => weekSlots[idx].lanes[laneIdx] !== undefined)) {
        laneIdx++;
      }

      coveredIndices.forEach((idx, posInWeek) => {
        const slot = weekSlots[idx];
        slot.lanes[laneIdx] = {
          ev,
          isGlobalStart: slot.iso === ev.Date,
          isGlobalEnd: slot.iso === ev.Date_Fin,
          isVisualStart: posInWeek === 0,
          isVisualEnd: posInWeek === coveredIndices.length - 1,
          spanCount: coveredIndices.length
        };
      });
    });
  }

  let html = "";
  slots.forEach(slot => {
    if (!slot) {
      html += `<div class="cal-day empty"></div>`;
      return;
    }

    const { day, iso, lanes } = slot;
    const vac = getVacationForDate(iso);
    const ferie = getHolidayForDate(iso);

    const classes = ["cal-day"];
    if (vac) classes.push("is-vacation");
    if (ferie) classes.push("is-ferie");
    if (iso === todayIso) classes.push("is-today");
    if (iso === selectedDateStr) classes.push("is-selected");

    const topBadges = [];
    if (vac) topBadges.push(`<span class="mini-dot" style="background:#D4A017;" title="${escapeHtml(vac.label)}"></span>`);
    if (ferie) topBadges.push(`<span class="mini-dot" style="background:#E85A71;" title="${escapeHtml(ferie)}"></span>`);

    let eventsStackHtml = "";
    for (let l = 0; l < lanes.length; l++) {
      const entry = lanes[l];
      if (!entry) {
        eventsStackHtml += `<div class="cal-ev-pill" style="visibility:hidden;">&nbsp;</div>`;
        continue;
      }

      const { ev, isGlobalStart, isGlobalEnd, isVisualStart, isVisualEnd, spanCount } = entry;
      const pillClasses = ["cal-ev-pill", getEventPillClass(ev.Ecole)];

      if (spanCount > 1) {
        if (isVisualStart) pillClasses.push("span-start", "span-label-holder");
        else if (isVisualEnd) pillClasses.push("span-end", "span-continuation-text");
        else pillClasses.push("span-mid", "span-continuation-text");
      } else {
        if (!isGlobalStart && !isGlobalEnd) pillClasses.push("span-mid");
        else if (!isGlobalStart) pillClasses.push("span-end");
        else if (!isGlobalEnd) pillClasses.push("span-start");
      }

      const labelText = isVisualStart ? escapeHtml(ev.Titre) : "&nbsp;";
      eventsStackHtml += `
        <div class="${pillClasses.join(" ")}"
             title="${escapeHtml(ev.Titre)} (${escapeHtml(formatEventDateTimeLine(ev))})"
             onclick="event.stopPropagation(); selectCalendarDay('${iso}'); openEventBubble('${escapeAttr(ev.ID)}');">
          ${labelText}
        </div>
      `;
    }

    html += `
      <div class="${classes.join(" ")}" onclick="selectCalendarDay('${iso}')">
        <div class="cal-day-top">
          <span class="cal-day-num">${day}</span>
          <div class="cal-day-badges">${topBadges.join("")}</div>
        </div>
        <div class="cal-events-stack">${eventsStackHtml}</div>
      </div>
    `;
  });

  gridEl.innerHTML = html;
  renderSelectedDayDetail();
  renderAgendaAddPanel();
}

function renderSelectedDayDetail() {
  const box = document.getElementById("cal-selected-detail");
  if (!box) return;

  const vac = getVacationForDate(selectedDateStr);
  const ferie = getHolidayForDate(selectedDateStr);
  const dayEvents = (appData.agenda || []).filter(ev => isEventOnDate(ev, selectedDateStr));

  const dateObj = new Date(selectedDateStr + "T12:00:00");
  const niceDate = dateObj.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const tags = [];
  if (ferie) tags.push(`<span class="badge" style="background:#FDECEF; color:#B82E46;">🇫🇷 ${escapeHtml(ferie)}</span>`);
  if (vac) tags.push(`<span class="badge" style="background:#FFF5D6; color:#8F6400;">☀️ ${escapeHtml(vac.label)}</span>`);

  const eventsHtml = dayEvents.length
    ? dayEvents.map(ev => `
        <div class="event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')" style="background:#F7FBFD; border:1px solid var(--border); border-radius:10px; padding:10px; margin-top:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong>${escapeHtml(ev.Titre)}</strong>
            ${getEcoleBadge(ev.Ecole)}
          </div>
          <p style="font-size:0.84rem; color:var(--primary-dark); font-weight:600; margin-top:4px;">
            📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu || "")}
          </p>
          ${ev.Description ? `<p style="font-size:0.88rem; margin-top:4px;">${escapeHtml(ev.Description)}</p>` : ""}
          <p style="font-size:0.78rem; color:var(--primary-dark); font-weight:700; margin-top:6px;">
            🔍 Cliquer pour ouvrir${adminSession ? " / modifier / supprimer" : ""}
          </p>
        </div>
      `).join("")
    : `<p style="font-size:0.86rem; color:var(--text-muted); margin-top:6px;">Aucun événement programmé à cette date.</p>`;

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
      <strong style="text-transform:capitalize; color:var(--primary-dark);">📌 ${escapeHtml(niceDate)}</strong>
      ${adminSession ? `<button type="button" class="btn-edit" onclick="prefillAgendaFormDate('${selectedDateStr}')">➕ Ajouter un événement ce jour</button>` : ""}
    </div>
    ${tags.length ? `<div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">${tags.join("")}</div>` : ""}
    ${eventsHtml}
  `;
}

function toggleAgendaAddCollapse() {
  agendaAddCollapsed = !agendaAddCollapsed;
  renderAgendaAddPanel();
}

function renderAgendaAddPanel() {
  const panel = document.getElementById("agenda-rpe-add-panel");
  if (!panel) return;
  if (!adminSession) {
    panel.innerHTML = "";
    return;
  }

  panel.innerHTML = `
    <div class="card" style="border:2px solid var(--primary); margin-top:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; cursor:pointer;" onclick="toggleAgendaAddCollapse()">
        <strong style="color:var(--primary-dark);">➕ Ajouter un événement à l'agenda (Espace RPE)</strong>
        <button type="button" class="chip">${agendaAddCollapsed ? "▼ Ouvrir" : "▲ Réduire"}</button>
      </div>
      ${agendaAddCollapsed ? "" : `
        <form id="cal-add-event-form" onsubmit="submitAgendaEventFromCalendar(event)" style="margin-top:14px;">
          <div class="form-group">
            <label>Titre de l'événement *</label>
            <input type="text" name="Titre" class="form-control" required placeholder="Ex : Réunion préparation kermesse">
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Date de début *</label>
              <input type="date" id="cal-add-date" name="Date" class="form-control" value="${escapeHtml(selectedDateStr)}" required onchange="syncCalAddEndDate()">
            </div>
            <div class="form-group">
              <label>Date de fin *</label>
              <input type="date" id="cal-add-date-fin" name="Date_Fin" class="form-control" value="${escapeHtml(selectedDateStr)}" min="${escapeHtml(selectedDateStr)}" required>
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Heure de début *</label>
              <input type="time" name="Heure" class="form-control" value="18:00" required>
            </div>
            <div class="form-group">
              <label>Heure de fin (optionnel)</label>
              <input type="time" name="Heure_Fin" class="form-control" value="">
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>École concernée</label>
              <select name="Ecole" class="form-control">
                <option value="Maternelle">Maternelle</option>
                <option value="Elementaire">Élémentaire</option>
                <option value="Les deux" selected>Les deux</option>
              </select>
            </div>
            <div class="form-group">
              <label>Lieu *</label>
              <input type="text" name="Lieu" class="form-control" required placeholder="Ex : Groupe scolaire de la Taffarette">
            </div>
          </div>
          <div class="form-group">
            <label>Description (optionnel)</label>
            <textarea name="Description" class="form-control" rows="2" placeholder="Détails complémentaires si nécessaire..."></textarea>
          </div>
          <div class="form-group">
            <label>Modalités de participation (optionnel)</label>
            <input type="text" name="Modalites" class="form-control" placeholder="Ex : Entrée libre / Sur inscription">
          </div>
          <button type="submit" id="cal-add-submit-btn" class="btn-primary">Enregistrer l'événement dans l'agenda</button>
          <p id="cal-add-feedback" style="margin-top:8px; font-size:0.85rem; font-weight:700; color:var(--primary-dark);"></p>
        </form>
      `}
    </div>
  `;
}

function syncCalAddEndDate() {
  const startEl = document.getElementById("cal-add-date");
  const endEl = document.getElementById("cal-add-date-fin");
  if (!startEl || !endEl) return;
  endEl.min = startEl.value;
  if (!endEl.value || endEl.value < startEl.value) {
    endEl.value = startEl.value;
  }
}

function prefillAgendaFormDate(isoStr) {
  agendaAddCollapsed = false;
  renderAgendaAddPanel();
  const input = document.getElementById("cal-add-date");
  const inputFin = document.getElementById("cal-add-date-fin");
  if (input) {
    input.value = isoStr;
    input.focus();
  }
  if (inputFin) {
    inputFin.min = isoStr;
    inputFin.value = isoStr;
  }
}

async function submitAgendaEventFromCalendar(e) {
  e.preventDefault();
  if (!adminSession || isSubmittingAgendaEvent) return;

  const btn = document.getElementById("cal-add-submit-btn");
  const feedback = document.getElementById("cal-add-feedback");
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());
  if (!item.Date_Fin || item.Date_Fin < item.Date) {
    item.Date_Fin = item.Date;
  }

  isSubmittingAgendaEvent = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement en cours...";
  }
  if (feedback) {
    feedback.textContent = "Envoi en cours vers l'agenda, merci de patienter...";
  }

  if (!API_URL) {
    syncLocalDemoAfterChange("Agenda", "add", null, item);
    selectedDateStr = item.Date;
    const parts = item.Date.split("-");
    calViewDate = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
    agendaAddCollapsed = true;
    isSubmittingAgendaEvent = false;
    renderAll();
    return;
  }

  const tempId = "TEMP-" + Date.now();
  const optimisticEvent = normalizeEventRecord({
    ID: tempId,
    ...item,
    Statut: "Actif",
    Auteur_RPE: adminSession.nomAffiche
  });
  appData.agenda = [...(appData.agenda || []), optimisticEvent];
  selectedDateStr = item.Date;
  const parts = item.Date.split("-");
  calViewDate = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
  agendaAddCollapsed = true;
  renderAll();

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) {
        applyPublicPayload(json.publicData);
      } else {
        await fetchPublicData();
      }
    } else {
      appData.agenda = (appData.agenda || []).filter(ev => ev.ID !== tempId);
      renderAll();
      alert("❌ " + json.message);
    }
  } catch (err) {
    appData.agenda = (appData.agenda || []).filter(ev => ev.ID !== tempId);
    renderAll();
    alert("❌ Erreur de connexion lors de l'ajout de l'événement.");
  } finally {
    isSubmittingAgendaEvent = false;
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Enregistrer l'événement dans l'agenda";
    }
  }
}

function setAgendaFilter(filter, btn) {
  currentAgendaFilter = filter;
  btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderAgenda();
}

function renderAgenda() {
  const container = document.getElementById("agenda-list");
  let list = appData.agenda || [];
  if (currentAgendaFilter !== "Tous") {
    list = list.filter(ev => ev.Ecole === currentAgendaFilter);
  }
  container.innerHTML = list.length ? list.map(ev => `
    <div class="card event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.88rem; font-weight:600; color:var(--primary-dark); margin-bottom:6px;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu)}
      </p>
      ${ev.Description ? `<p style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(ev.Description)}</p>` : ""}
      ${ev.Modalites ? `
        <p style="font-size:0.82rem; background:#F2F8FA; padding:6px 10px; border-radius:8px;">
          <strong>Modalités :</strong> ${escapeHtml(ev.Modalites)}
        </p>
      ` : ""}
      <div class="prev-card-footer-hint">
        <span>🔍 Cliquer pour ouvrir le détail${adminSession ? " / Modifier / Supprimer" : ""}</span>
      </div>
    </div>
  `).join("") : `<div class="card"><p>Aucun événement trouvé pour ce filtre.</p></div>`;
}

function openEventBubble(eventId, startInEditMode = false) {
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  const editMode = Boolean(startInEditMode && adminSession);

  const body = document.getElementById("event-modal-body");

  if (editMode) {
    body.innerHTML = `
      <div style="padding-right:40px; margin-bottom:10px;">
        <span class="badge badge-both">Espace RPE</span>
      </div>
      <h3 id="event-modal-title" style="font-size:1.18rem; color:var(--primary-dark); margin-bottom:12px;">
        ✏️ Modifier l'événement
      </h3>
      <form onsubmit="submitEventBubbleEdit(event, '${escapeAttr(ev.ID)}')">
        <div class="form-group">
          <label>Titre de l'événement *</label>
          <input type="text" name="Titre" class="form-control" value="${escapeHtml(ev.Titre)}" required>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Date de début *</label>
            <input type="date" id="bubble-ev-date-start" name="Date" class="form-control" value="${escapeHtml(ev.Date)}" required onchange="syncBubbleEventEndDate()">
          </div>
          <div class="form-group">
            <label>Date de fin *</label>
            <input type="date" id="bubble-ev-date-end" name="Date_Fin" class="form-control" value="${escapeHtml(ev.Date_Fin || ev.Date)}" min="${escapeHtml(ev.Date)}" required>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Heure de début *</label>
            <input type="time" name="Heure" class="form-control" value="${escapeHtml(ev.Heure || '18:00')}" required>
          </div>
          <div class="form-group">
            <label>Heure de fin (optionnel)</label>
            <input type="time" name="Heure_Fin" class="form-control" value="${escapeHtml(ev.Heure_Fin || '')}">
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>École concernée</label>
            <select name="Ecole" class="form-control">
              <option value="Maternelle" ${ev.Ecole === "Maternelle" ? "selected" : ""}>Maternelle</option>
              <option value="Elementaire" ${ev.Ecole === "Elementaire" ? "selected" : ""}>Élémentaire</option>
              <option value="Les deux" ${ev.Ecole === "Les deux" ? "selected" : ""}>Les deux</option>
            </select>
          </div>
          <div class="form-group">
            <label>Lieu *</label>
            <input type="text" name="Lieu" class="form-control" value="${escapeHtml(ev.Lieu)}" required>
          </div>
        </div>
        <div class="form-group">
          <label>Description (optionnel)</label>
          <textarea name="Description" class="form-control" rows="3">${escapeHtml(ev.Description || "")}</textarea>
        </div>
        <div class="form-group">
          <label>Modalités de participation (optionnel)</label>
          <input type="text" name="Modalites" class="form-control" value="${escapeHtml(ev.Modalites || "")}">
        </div>
        <div class="admin-actions">
          <button type="submit" id="bubble-ev-save-btn" class="btn-primary">💾 Enregistrer les modifications</button>
          <button type="button" class="chip" onclick="openEventBubble('${escapeAttr(ev.ID)}', false)">Annuler</button>
        </div>
      </form>
    `;
  } else {
    body.innerHTML = `
      <div style="padding-right:42px; margin-bottom:10px; display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <h3 id="event-modal-title" style="font-size:1.22rem; color:var(--primary-dark); margin-bottom:10px; line-height:1.3;">
        ${escapeHtml(ev.Titre)}
      </h3>
      <p style="font-size:0.92rem; font-weight:700; color:var(--primary-dark); margin-bottom:12px;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))}<br>
        📍 ${escapeHtml(ev.Lieu)}
      </p>
      ${ev.Description ? `
        <div style="font-size:0.95rem; white-space:pre-line; line-height:1.6; color:var(--text); margin-bottom:14px;">
          ${escapeHtml(ev.Description)}
        </div>
      ` : ""}
      ${ev.Modalites ? `
        <p style="font-size:0.86rem; background:var(--primary-light); padding:10px 13px; border-radius:10px; color:var(--primary-dark);">
          ℹ️ <strong>Modalités :</strong> ${escapeHtml(ev.Modalites)}
        </p>
      ` : ""}
      ${ev.Auteur_RPE ? `<p style="font-size:0.76rem; color:var(--text-muted); margin-top:12px;">Publié par ${escapeHtml(ev.Auteur_RPE)}</p>` : ""}
      ${adminSession ? `
        <div class="admin-actions" style="margin-top:16px; padding-top:12px; border-top:1px solid var(--border);">
          <button type="button" class="btn-edit" onclick="openEventBubble('${escapeAttr(ev.ID)}', true)">✏️ Modifier cet événement</button>
          <button type="button" class="btn-del" id="bubble-ev-del-btn" onclick="deleteEventFromBubble('${escapeAttr(ev.ID)}')">🗑️ Supprimer</button>
        </div>
      ` : ""}
    `;
  }

  const backdrop = document.getElementById("event-modal-backdrop");
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function syncBubbleEventEndDate() {
  const s = document.getElementById("bubble-ev-date-start");
  const e = document.getElementById("bubble-ev-date-end");
  if (!s || !e) return;
  e.min = s.value;
  if (!e.value || e.value < s.value) e.value = s.value;
}

function closeEventBubble() {
  const backdrop = document.getElementById("event-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function handleEventBackdropClick(e) {
  if (e.target && e.target.id === "event-modal-backdrop") closeEventBubble();
}

async function submitEventBubbleEdit(e, eventId) {
  e.preventDefault();
  if (!adminSession) return;
  const btn = document.getElementById("bubble-ev-save-btn");
  if (btn && btn.disabled) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement...";
  }

  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());
  if (!item.Date_Fin || item.Date_Fin < item.Date) item.Date_Fin = item.Date;

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Agenda", "edit", eventId, item);
      selectedDateStr = item.Date;
      openEventBubble(eventId, false);
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "editItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        id: eventId,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      selectedDateStr = item.Date;
      if (json.publicData) applyPublicPayload(json.publicData);
      openEventBubble(eventId, false);
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "💾 Enregistrer les modifications";
    }
  }
}

async function deleteEventFromBubble(eventId) {
  if (!adminSession || !confirm("Supprimer définitivement cet événement de l'agenda ?")) return;
  const btn = document.getElementById("bubble-ev-del-btn");
  if (btn && btn.disabled) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Suppression...";
  }

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Agenda", "delete", eventId, null);
      closeEventBubble();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        id: eventId
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      closeEventBubble();
      if (json.publicData) applyPublicPayload(json.publicData);
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🗑️ Supprimer";
    }
  }
}

// ================= 5. PRÉVENTION & BULLE DÉTAILLÉE =================
function setPreventionTheme(theme, btn) {
  currentPrevTheme = theme;
  btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderPrevention();
}

function renderPrevention() {
  const container = document.getElementById("prevention-list");
  let list = appData.prevention || [];
  if (currentPrevTheme !== "Tous") {
    list = list.filter(p => p.Theme === currentPrevTheme);
  }
  container.innerHTML = list.length ? list.map(p => {
    const excerpt = String(p.Contenu_Adulte_Enfant || "").slice(0, 150) + (String(p.Contenu_Adulte_Enfant || "").length > 150 ? "..." : "");
    return `
      <div class="card event-card-clickable" onclick="openPreventionBubble('${escapeAttr(p.ID)}')">
        <div class="card-header">
          <span class="card-title">${escapeHtml(p.Titre_Fiche)}</span>
          <span class="badge badge-mat">${escapeHtml(p.Theme)}</span>
        </div>
        <p style="font-size:0.78rem; font-weight:700; color:var(--primary-dark); margin-bottom:6px;">🎯 Niveau : ${escapeHtml(p.Niveau || "Tous niveaux")}</p>
        <p style="font-size:0.89rem; color:var(--text);">${escapeHtml(excerpt)}</p>
        <div class="prev-card-footer-hint">🔍 Cliquer pour ouvrir la fiche complète & les ressources</div>
      </div>
    `;
  }).join("") : `<div class="card"><p>Aucune fiche prévention dans ce thème.</p></div>`;
}

function openPreventionBubble(id) {
  const pool = (adminDashboardData && adminDashboardData.prevention) ? adminDashboardData.prevention : (appData.prevention || []);
  const p = pool.find(item => String(item.ID).trim() === String(id).trim());
  if (!p) return;

  const images = String(p.Images_Drive || "").split(",").map(s => s.trim()).filter(Boolean);
  const attachments = String(p.Pieces_Jointes || "").split(",").map(s => s.trim()).filter(Boolean);

  const imagesHtml = images.length ? `
    <div style="display:grid; gap:10px; margin:14px 0;">
      ${images.map(url => `<img src="${escapeAttr(url)}" alt="Illustration prévention" style="width:100%; border-radius:12px; border:1px solid var(--border);">`).join("")}
    </div>
  ` : "";

  const attachHtml = attachments.length ? `
    <div style="margin-top:12px; display:flex; flex-direction:column; gap:6px;">
      <strong>📎 Pièces jointes :</strong>
      ${attachments.map((url, idx) => `<a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer" class="btn-edit">📄 Ouvrir le document ${idx + 1}</a>`).join("")}
    </div>
  ` : "";

  const body = document.getElementById("prev-modal-body");
  body.innerHTML = `
    <div style="padding-right:40px; margin-bottom:10px; display:flex; flex-wrap:wrap; gap:6px;">
      <span class="badge badge-mat">${escapeHtml(p.Theme)}</span>
      <span class="badge badge-both">${escapeHtml(p.Niveau || "Tous niveaux")}</span>
    </div>
    <h3 id="prev-modal-title" style="font-size:1.2rem; color:var(--primary-dark); margin-bottom:10px;">${escapeHtml(p.Titre_Fiche)}</h3>
    <div style="font-size:0.94rem; white-space:pre-line; line-height:1.6;">${escapeHtml(p.Contenu_Adulte_Enfant)}</div>
    ${imagesHtml}
    ${p.Ressource_Livre_Lien ? `
      <div style="margin-top:14px; background:var(--primary-light); padding:10px 12px; border-radius:10px; font-size:0.86rem;">
        📚 <strong>Ressource recommandée :</strong> ${escapeHtml(p.Ressource_Livre_Lien)}
      </div>
    ` : ""}
    ${attachHtml}
  `;

  const backdrop = document.getElementById("prev-modal-backdrop");
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePreventionBubble() {
  const backdrop = document.getElementById("prev-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function handlePrevBackdropClick(e) {
  if (e.target && e.target.id === "prev-modal-backdrop") closePreventionBubble();
}

function togglePrevQuickAdd(force) {
  const box = document.getElementById("prev-quick-add-box");
  const show = force !== undefined ? force : box.classList.contains("hidden");
  box.classList.toggle("hidden", !show);
  if (show) {
    uploadedPrevImages = [];
    document.getElementById("prev-images-drive-input").value = "";
    document.getElementById("prev-paste-preview").innerHTML = "";
  }
}

async function submitPrevQuickForm(e) {
  e.preventDefault();
  if (!adminSession) return;
  const btn = document.getElementById("prev-quick-submit-btn");
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "⏳ Publication...";

  const item = Object.fromEntries(new FormData(e.target).entries());
  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Prevention", "add", null, item);
      togglePrevQuickAdd(false);
      renderAll();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Prevention",
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      togglePrevQuickAdd(false);
      if (json.publicData) applyPublicPayload(json.publicData);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Publier la fiche";
  }
}

// ================= 6. ÉCHANGES / FAQ / ÉCOLES =================
async function submitPublicQuestion(e) {
  e.preventDefault();
  const btn = document.getElementById("btn-submit-question");
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "⏳ Envoi en cours...";

  const data = Object.fromEntries(new FormData(e.target).entries());
  try {
    if (!API_URL) {
      alert("✅ Merci ! Votre question a bien été enregistrée (mode démo local).");
      e.target.reset();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ action: "submitQuestion", ...data })
    });
    const json = await res.json();
    if (json.status === "success") {
      alert("✅ Merci ! Votre question a été transmise aux représentants de parents d'élèves.");
      e.target.reset();
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "Envoyer ma question aux RPE";
  }
}

function renderEchanges() {
  const faqEl = document.getElementById("faq-list");
  const faqs = appData.faq || [];
  faqEl.innerHTML = faqs.length ? faqs.map(f => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">❓ ${escapeHtml(f.Question)}</span>
        <span class="badge badge-both">${escapeHtml(f.Categorie || "Info")}</span>
      </div>
      <p style="font-size:0.9rem; white-space:pre-line;">${escapeHtml(f.Reponse)}</p>
      ${f.Ressource_Lien ? `<p style="margin-top:8px;"><a href="${escapeAttr(f.Ressource_Lien)}" target="_blank" rel="noopener noreferrer" class="link-btn">🔗 Lien utile →</a></p>` : ""}
    </div>
  `).join("") : `<div class="card"><p>Aucune question publiée dans la FAQ pour le moment.</p></div>`;

  const ecolesEl = document.getElementById("ecoles-list");
  const ecoles = appData.ecoles || [];
  ecolesEl.innerHTML = ecoles.map(ec => `
    <div class="card">
      <h4 style="color:var(--primary-dark); margin-bottom:6px;">🏫 ${escapeHtml(ec.Etablissement)}</h4>
      <p style="font-size:0.86rem;">📍 ${escapeHtml(ec.Adresse)} • 📞 ${escapeHtml(ec.Telephone)}</p>
      <p style="font-size:0.86rem; margin-top:4px;">🕒 ${escapeHtml(ec.Horaires)}</p>
      ${ec.Infos_Utiles ? `<p style="font-size:0.84rem; color:var(--text-muted); margin-top:4px;">ℹ️ ${escapeHtml(ec.Infos_Utiles)}</p>` : ""}
    </div>
  `).join("");
}

// ================= 7. ADMINISTRATION RPE =================
function openAdminGate() {
  if (adminSession) {
    navigateTo("admin");
    renderAdminTab(currentAdminTab);
    return;
  }
  document.getElementById("admin-login-backdrop").classList.add("open");
}

function closeAdminLoginModal() {
  document.getElementById("admin-login-backdrop").classList.remove("open");
}

async function submitAdminLogin(e) {
  e.preventDefault();
  const identifiant = document.getElementById("login-id").value.trim();
  const motDePasse = document.getElementById("login-pwd").value.trim();
  const btn = document.getElementById("btn-login-submit");
  btn.disabled = true;
  btn.textContent = "⏳ Connexion...";

  try {
    if (!API_URL) {
      adminSession = { identifiant, motDePasse, nomAffiche: identifiant || "Admin RPE (Démo)", role: "Admin" };
      adminDashboardData = {
        actualites: appData.actualites,
        agenda: appData.agenda,
        prevention: appData.prevention,
        faq: appData.faq,
        questions: [],
        ecoles: appData.ecoles,
        rpe: appData.rpe
      };
      closeAdminLoginModal();
      document.getElementById("admin-welcome-msg").textContent = `Connecté en tant que ${adminSession.nomAffiche}`;
      renderAll();
      navigateTo("admin");
      renderAdminTab("questions");
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ action: "loginAdmin", identifiant, motDePasse })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminSession = { identifiant, motDePasse, nomAffiche: json.admin.nomAffiche, role: json.admin.role };
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      closeAdminLoginModal();
      document.getElementById("admin-welcome-msg").textContent = `Connecté en tant que ${adminSession.nomAffiche}`;
      renderAll();
      navigateTo("admin");
      renderAdminTab("questions");
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "Se connecter";
  }
}

function logoutAdmin() {
  adminSession = null;
  adminDashboardData = null;
  renderAll();
  navigateTo("accueil");
}

function switchAdminTab(tab, btn) {
  currentAdminTab = tab;
  btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderAdminTab(tab);
}

function renderAdminTab(tab) {
  const box = document.getElementById("admin-tab-content");
  if (!box || !adminDashboardData) return;

  if (tab === "questions") {
    const qs = adminDashboardData.questions || [];
    box.innerHTML = qs.length ? qs.map(q => `
      <div class="card">
        <div class="card-header">
          <strong>${escapeHtml(q.Pseudo || "Anonyme")} (${escapeHtml(q.Ecole || "")})</strong>
          <span class="badge ${q.Statut === 'Traité' ? 'badge-both' : 'badge-elem'}">${escapeHtml(q.Statut)}</span>
        </div>
        <p style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(q.Question)}</p>
        <form onsubmit="submitAdminAnswer(event, '${escapeAttr(q.ID)}')">
          <div class="form-group">
            <label>Réponse des RPE</label>
            <textarea name="reponse" class="form-control" rows="2" required>${escapeHtml(q.Reponse_RPE || "")}</textarea>
          </div>
          <label style="font-size:0.82rem; display:flex; align-items:center; gap:6px; margin-bottom:8px;">
            <input type="checkbox" name="publierFAQ" checked> Publier cette question/réponse dans la FAQ publique
          </label>
          <div class="admin-actions">
            <button type="submit" class="btn-primary">💾 Enregistrer la réponse</button>
            <button type="button" class="btn-del" onclick="adminDeleteItem('Boite_Questions', '${escapeAttr(q.ID)}')">🗑️ Supprimer</button>
          </div>
        </form>
      </div>
    `).join("") : `<div class="card"><p>Aucune question reçue pour le moment.</p></div>`;
    return;
  }

  const list = adminDashboardData[tab.toLowerCase()] || [];
  box.innerHTML = `
    <div style="margin-bottom:12px;">
      <button type="button" class="btn-primary" onclick="openAdminItemForm('${tab}', null)">➕ Ajouter un élément (${tab})</button>
    </div>
    <div id="admin-item-editor-slot"></div>
    ${list.map(item => {
      const label = item.Titre || item.Titre_Fiche || item.Question || item.Etablissement || item.Prenom_Nom || ("ID " + item.ID);
      return `
        <div class="card">
          <div class="card-header">
            <span class="card-title">${escapeHtml(label)}</span>
            <span class="badge badge-mat">${escapeHtml(item.Statut || "Actif")}</span>
          </div>
          <div class="admin-actions">
            <button type="button" class="btn-edit" onclick="openAdminItemForm('${tab}', '${escapeAttr(item.ID)}')">✏️ Modifier</button>
            <button type="button" class="btn-del" onclick="adminDeleteItem('${tab}', '${escapeAttr(item.ID)}')">🗑️ Supprimer</button>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function openAdminItemForm(table, id) {
  const slot = document.getElementById("admin-item-editor-slot");
  const list = adminDashboardData[table.toLowerCase()] || [];
  const item = id ? list.find(x => String(x.ID) === String(id)) : {};

  let fieldsHtml = "";
  if (table === "Agenda") {
    fieldsHtml = `
      <div class="form-group"><label>Titre *</label><input name="Titre" class="form-control" value="${escapeHtml(item.Titre || "")}" required></div>
      <div class="form-row-2">
        <div class="form-group"><label>Date de début *</label><input type="date" name="Date" class="form-control" value="${escapeHtml(String(item.Date || "").slice(0,10))}" required></div>
        <div class="form-group"><label>Date de fin *</label><input type="date" name="Date_Fin" class="form-control" value="${escapeHtml(String(item.Date_Fin || item.Date || "").slice(0,10))}" required></div>
      </div>
      <div class="form-row-2">
        <div class="form-group"><label>Heure de début *</label><input type="time" name="Heure" class="form-control" value="${escapeHtml(item.Heure || "18:00")}" required></div>
        <div class="form-group"><label>Heure de fin (optionnel)</label><input type="time" name="Heure_Fin" class="form-control" value="${escapeHtml(item.Heure_Fin || "")}"></div>
      </div>
      <div class="form-row-2">
        <div class="form-group"><label>École</label><select name="Ecole" class="form-control">
          <option value="Maternelle" ${item.Ecole === "Maternelle" ? "selected" : ""}>Maternelle</option>
          <option value="Elementaire" ${item.Ecole === "Elementaire" ? "selected" : ""}>Élémentaire</option>
          <option value="Les deux" ${(!item.Ecole || item.Ecole === "Les deux") ? "selected" : ""}>Les deux</option>
        </select></div>
        <div class="form-group"><label>Lieu *</label><input name="Lieu" class="form-control" value="${escapeHtml(item.Lieu || "")}" required></div>
      </div>
      <div class="form-group"><label>Description (optionnel)</label><textarea name="Description" class="form-control" rows="2">${escapeHtml(item.Description || "")}</textarea></div>
      <div class="form-group"><label>Modalités (optionnel)</label><input name="Modalites" class="form-control" value="${escapeHtml(item.Modalites || "")}"></div>
    `;
  } else if (table === "Actualites") {
    fieldsHtml = `
      <div class="form-group"><label>Titre *</label><input name="Titre" class="form-control" value="${escapeHtml(item.Titre || "")}" required></div>
      <div class="form-group"><label>Catégorie</label><input name="Categorie" class="form-control" value="${escapeHtml(item.Categorie || "Vie scolaire")}"></div>
      <div class="form-group"><label>Contenu *</label><textarea name="Contenu" class="form-control" rows="3" required>${escapeHtml(item.Contenu || "")}</textarea></div>
    `;
  } else if (table === "Prevention") {
    fieldsHtml = `
      <div class="form-group"><label>Titre de la fiche *</label><input name="Titre_Fiche" class="form-control" value="${escapeHtml(item.Titre_Fiche || "")}" required></div>
      <div class="form-row-2">
        <div class="form-group"><label>Thème</label><input name="Theme" class="form-control" value="${escapeHtml(item.Theme || "Harcèlement")}"></div>
        <div class="form-group"><label>Niveau</label><input name="Niveau" class="form-control" value="${escapeHtml(item.Niveau || "Tous niveaux")}"></div>
      </div>
      <div class="form-group"><label>Contenu *</label><textarea name="Contenu_Adulte_Enfant" class="form-control" rows="4" required>${escapeHtml(item.Contenu_Adulte_Enfant || "")}</textarea></div>
      <div class="form-group"><label>Ressource / Lien</label><input name="Ressource_Livre_Lien" class="form-control" value="${escapeHtml(item.Ressource_Livre_Lien || "")}"></div>
    `;
  } else if (table === "FAQ") {
    fieldsHtml = `
      <div class="form-group"><label>Catégorie</label><input name="Categorie" class="form-control" value="${escapeHtml(item.Categorie || "Vie scolaire")}"></div>
      <div class="form-group"><label>Question *</label><input name="Question" class="form-control" value="${escapeHtml(item.Question || "")}" required></div>
      <div class="form-group"><label>Réponse *</label><textarea name="Reponse" class="form-control" rows="3" required>${escapeHtml(item.Reponse || "")}</textarea></div>
      <div class="form-group"><label>Lien ressource</label><input name="Ressource_Lien" class="form-control" value="${escapeHtml(item.Ressource_Lien || "")}"></div>
    `;
  } else if (table === "Ecoles") {
    fieldsHtml = `
      <div class="form-group"><label>Établissement *</label><input name="Etablissement" class="form-control" value="${escapeHtml(item.Etablissement || "")}" required></div>
      <div class="form-group"><label>Adresse</label><input name="Adresse" class="form-control" value="${escapeHtml(item.Adresse || "")}"></div>
      <div class="form-group"><label>Téléphone</label><input name="Telephone" class="form-control" value="${escapeHtml(item.Telephone || "")}"></div>
      <div class="form-group"><label>Horaires</label><input name="Horaires" class="form-control" value="${escapeHtml(item.Horaires || "")}"></div>
      <div class="form-group"><label>Infos utiles</label><textarea name="Infos_Utiles" class="form-control" rows="2">${escapeHtml(item.Infos_Utiles || "")}</textarea></div>
    `;
  } else if (table === "RPE") {
    fieldsHtml = `
      <div class="form-group"><label>Prénom & Nom *</label><input name="Prenom_Nom" class="form-control" value="${escapeHtml(item.Prenom_Nom || "")}" required></div>
      <div class="form-group"><label>Rôle *</label><input name="Role" class="form-control" value="${escapeHtml(item.Role || "Parent élu")}" required></div>
      <div class="form-group"><label>École</label><input name="Ecole_Rattachement" class="form-control" value="${escapeHtml(item.Ecole_Rattachement || "Maternelle & Élémentaire")}"></div>
      <div class="form-group"><label>Présentation (optionnel)</label><textarea name="Presentation" class="form-control" rows="2">${escapeHtml(item.Presentation || "")}</textarea></div>
      <div class="form-group"><label>Missions (optionnel)</label><input name="Missions_Projets" class="form-control" value="${escapeHtml(item.Missions_Projets || "")}"></div>
      <div class="form-group"><label>URL Photo d'identité (ou utilisez l'ajout rapide dans l'onglet L'équipe)</label><input name="Photo_Url" class="form-control" value="${escapeHtml(item.Photo_Url || "")}"></div>
    `;
  }

  slot.innerHTML = `
    <div class="card" style="border:2px solid var(--primary);">
      <h4 style="margin-bottom:10px;">${id ? "✏️ Modifier" : "➕ Ajouter"} (${table})</h4>
      <form onsubmit="adminSaveItem(event, '${table}', ${id ? `'${escapeAttr(id)}'` : "null"})">
        ${fieldsHtml}
        <div class="admin-actions">
          <button type="submit" class="btn-primary">💾 Enregistrer</button>
          <button type="button" class="chip" onclick="document.getElementById('admin-item-editor-slot').innerHTML=''">Annuler</button>
        </div>
      </form>
    </div>
  `;
}

async function adminSaveItem(e, table, id) {
  e.preventDefault();
  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn && submitBtn.disabled) return;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Enregistrement...";
  }

  const item = Object.fromEntries(new FormData(e.target).entries());
  if (table === "Agenda" && (!item.Date_Fin || item.Date_Fin < item.Date)) {
    item.Date_Fin = item.Date;
  }

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange(table, id ? "edit" : "add", id, item);
      renderAdminTab(table);
      renderAll();
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: id ? "editItem" : "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table,
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      renderAdminTab(table);
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "💾 Enregistrer";
    }
  }
}

async function adminDeleteItem(table, id) {
  if (!confirm("Confirmer la suppression définitive ?")) return;
  if (!API_URL) {
    syncLocalDemoAfterChange(table, "delete", id, null);
    renderAdminTab(currentAdminTab);
    renderAll();
    return;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "deleteItem",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table,
      id
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    if (json.publicData) applyPublicPayload(json.publicData);
    renderAdminTab(currentAdminTab);
  }
}

async function submitAdminAnswer(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const reponse = fd.get("reponse");
  const publierFAQ = fd.get("publierFAQ") === "on";
  if (!API_URL) return;
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "answerQuestion",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      id,
      reponse,
      publierFAQ,
      categorieFAQ: "Vie scolaire"
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    if (json.publicData) applyPublicPayload(json.publicData);
    renderAdminTab("questions");
  }
}

function syncLocalDemoAfterChange(table, mode, id, item) {
  const key = table.toLowerCase();
  if (!appData[key]) appData[key] = [];
  if (mode === "add") {
    const newObj = { ID: String(Date.now()), ...item, Statut: "Actif", Auteur_RPE: adminSession ? adminSession.nomAffiche : "RPE" };
    appData[key].push(table === "Agenda" ? normalizeEventRecord(newObj) : newObj);
  } else if (mode === "edit") {
    appData[key] = appData[key].map(x => {
      if (String(x.ID) !== String(id)) return x;
      const updated = { ...x, ...item };
      return table === "Agenda" ? normalizeEventRecord(updated) : updated;
    });
  } else if (mode === "delete") {
    appData[key] = appData[key].filter(x => String(x.ID) !== String(id));
  }
  if (adminDashboardData) adminDashboardData[key] = appData[key];
}
