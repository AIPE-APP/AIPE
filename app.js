/**
 * CONFIGURATION DE L'APPLICATION AIPE FERRIÈRES-EN-BRIE (V20 — Environnement officiel AIPE)
 * URL /exec du déploiement Google Apps Script (compte aipe.appli@gmail.com) :
 */
const API_URL = "https://script.google.com/macros/s/AKfycbw9VeLBKWZTwDyS_Ul9rNR7zqAUI9ko159DjFIqdP1u508sCesT-nxkkfXyu9e1lkvzBQ/exec";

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

const PUBLIC_DATA_CACHE_KEY = "aipe_public_data_cache_v1";

function createEmptyAppData() {
  return {
    conseilMois: DEFAULT_CONSEIL_MOIS,
    menuSemaine: { titre: "", imageUrl: "", dateMaj: "" },
    flashInfo: "",
    actualites: [],
    agenda: [],
    prevention: [],
    faq: [],
    ecoles: [],
    rpe: [],
    documents: [],
    sondages: []
  };
}

function getLocalTodayIso(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function safeUrl(rawUrl, allowDataImage = false) {
  const s = String(rawUrl || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^mailto:/i.test(s) || /^tel:/i.test(s)) return s;
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)) return s;
  if (allowDataImage && /^\.\/[a-zA-Z0-9/_\-.]+$/.test(s) && !s.includes("..")) return s;
  return "";
}

const ADMIN_SESSION_STORAGE_KEY = "aipe_rpe_session_v1";

let appData = API_URL ? createEmptyAppData() : JSON.parse(JSON.stringify(DEMO_DATA));
let hasLoadedLiveData = !API_URL;
let isLoadingPublicData = Boolean(API_URL);
let hasServerDocuments = false;
let hasServerSondages = false;
let currentDocsFilter = "Tous";
const expandedDocIds = {};
const pollTempSelections = {};
let deferredPwaPrompt = null;
let prevAgeMode = "mat";
let activePrevThemeId = null;
let activePrevSubTab = "comprendre";
let prevPickedWeather = null;
const prevQuizState = {};
let adminSession = null;
let adminDashboardData = null;
let currentAdminTab = "questions";
let currentAgendaFilter = "Tous";
let agendaViewMode = "calendar";
let showPastAgendaEvents = false;
let currentPrevTheme = "Tous";
let currentPrevNiveau = "Tous";
let currentPrevSearch = "";
let activePreventionId = null;
let isEditingPreventionDetail = false;
let editPrevImages = [];
let calViewDate = new Date();
let selectedDateStr = getLocalTodayIso();
let agendaAddCollapsed = true;
let isSubmittingAgendaEvent = false;
let uploadedPrevImages = [];
let syncPillTimer = null;

function showSyncPill(message, isDone = false) {
  const pill = document.getElementById("sync-status-pill");
  if (!pill) return;
  if (syncPillTimer) {
    clearTimeout(syncPillTimer);
    syncPillTimer = null;
  }
  pill.textContent = message;
  pill.classList.toggle("ok", Boolean(isDone));
  pill.classList.remove("hidden");
  if (isDone) {
    syncPillTimer = setTimeout(() => {
      pill.classList.add("hidden");
    }, 2400);
  }
}

function hideSyncPill() {
  const pill = document.getElementById("sync-status-pill");
  if (pill) pill.classList.add("hidden");
}

function openImageLightboxFromEl(el) {
  if (!el) return;
  openImageLightbox(el.dataset.url || "", el.dataset.caption || "");
}

function openImageLightbox(rawUrl, caption = "") {
  const url = safeUrl(rawUrl, true);
  if (!url) return;
  const backdrop = document.getElementById("image-lightbox-backdrop");
  const img = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");
  const zoomBtn = document.getElementById("lightbox-zoom-btn");
  if (!backdrop || !img) return;
  img.src = url;
  img.alt = caption || "Image agrandie";
  img.classList.remove("zoomed");
  if (capEl) capEl.textContent = caption || "Aperçu plein écran";
  if (zoomBtn) zoomBtn.textContent = "🔍 Zoomer";
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeImageLightbox() {
  const backdrop = document.getElementById("image-lightbox-backdrop");
  const img = document.getElementById("lightbox-img");
  if (backdrop) backdrop.classList.remove("open");
  if (img) img.classList.remove("zoomed");
  document.body.style.overflow = "";
}

function toggleLightboxZoom() {
  const img = document.getElementById("lightbox-img");
  const zoomBtn = document.getElementById("lightbox-zoom-btn");
  if (!img) return;
  const isZoomed = img.classList.toggle("zoomed");
  if (zoomBtn) zoomBtn.textContent = isZoomed ? "🔎 Réduire" : "🔍 Zoomer";
}

function handleLightboxBackdropClick(e) {
  if (e.target && e.target.id === "image-lightbox-backdrop") closeImageLightbox();
}

function handleHashDeepLink() {
  const hash = String(window.location.hash || "").trim();
  if (!hash) return;
  const themeMatch = /^#prevention-theme-([a-z0-9_-]+)$/i.exec(hash);
  if (themeMatch) {
    const tid = themeMatch[1].toLowerCase();
    if (typeof PREVENTION_THEMES_CATALOG !== "undefined" && PREVENTION_THEMES_CATALOG.some(t => t.id === tid)) {
      navigateTo("prevention");
      openPreventionThemePage(tid, "comprendre");
      return;
    }
  }
  const prevMatch = /^#prevention-(.+)$/.exec(hash);
  if (prevMatch) {
    const targetId = decodeURIComponent(prevMatch[1]);
    const exists = (appData.prevention || []).some(p => String(p.ID).trim() === String(targetId).trim());
    if (exists) {
      navigateTo("prevention");
      openPreventionArticle(targetId, false);
    }
    return;
  }
  const agendaAlbumMatch = /^#agenda-event-(.+)$/.exec(hash);
  if (agendaAlbumMatch) {
    const targetId = decodeURIComponent(agendaAlbumMatch[1]);
    const exists = (appData.agenda || []).some(ev => String(ev.ID).trim() === String(targetId).trim());
    if (exists) {
      navigateTo("agenda");
      openAgendaEventAlbum(targetId);
    }
    return;
  }
  const simplePages = ["accueil", "aipe", "equipe", "menu", "agenda", "prevention", "echanges", "documents", "sondages"];
  const key = hash.replace(/^#/, "").toLowerCase();
  if (simplePages.includes(key)) {
    navigateTo(key);
  }
}

async function restoreAdminSessionIfAny() {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.identifiant || !saved.motDePasse) return;
    adminSession = saved;
    const welcomeEl = document.getElementById("admin-welcome-msg");
    if (welcomeEl) welcomeEl.textContent = formatAdminWelcomeText();
    renderAll();
    if (!API_URL) return;
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "loginAdmin",
        identifiant: saved.identifiant,
        motDePasse: saved.motDePasse,
        fromRestore: true
      })
    });
    const json = await res.json();
    if (json && json.status === "success") {
      adminSession = {
        identifiant: saved.identifiant,
        motDePasse: saved.motDePasse,
        nomAffiche: json.admin.nomAffiche,
        role: json.admin.role,
        mustChangePassword: json.admin.mustChangePassword
      };
      sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession));
      adminDashboardData = json.adminData;
      if (welcomeEl) welcomeEl.textContent = formatAdminWelcomeText();
      if (json.publicData) applyPublicPayload(json.publicData);
      updateAdminVisibility();
      renderAdminStats();
    } else {
      sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      adminSession = null;
      adminDashboardData = null;
      renderAll();
    }
  } catch (e) {
    // Session conservée localement si hors-ligne temporaire
  }
}

// ================= INITIALISATION =================
document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    let swRefreshed = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!swRefreshed) {
        swRefreshed = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.register("./sw.js").then(reg => {
      if (reg && reg.update) reg.update().catch(() => {});
    }).catch(() => {});
  }
  initPasteZones();
  initPwaInstallHelper();
  hydratePublicDataFromCache();
  initSeasonalThemes();
  restoreAdminSessionIfAny();
  renderAll();
  handleHashDeepLink();
  if (API_URL) {
    fetchPublicData().then(() => handleHashDeepLink());
  }
});

let deleteConfirmResolver = null;

function confirmDeleteAction(itemLabel, warningText = "Cette suppression est définitive et ne pourra pas être annulée.") {
  return new Promise(resolve => {
    const backdrop = document.getElementById("delete-confirm-backdrop");
    if (!backdrop) {
      resolve(window.confirm(`⚠️ Êtes-vous vraiment sûr(e) de vouloir supprimer : ${itemLabel || "cet élément"} ?\n\n${warningText}`));
      return;
    }
    deleteConfirmResolver = resolve;
    const itemEl = document.getElementById("delete-confirm-item");
    const warnEl = document.getElementById("delete-confirm-warning");
    if (itemEl) itemEl.textContent = itemLabel || "Cet élément";
    if (warnEl) warnEl.textContent = warningText;
    backdrop.classList.add("open");
    setTimeout(() => {
      const cancelBtn = document.getElementById("btn-delete-cancel");
      if (cancelBtn) cancelBtn.focus();
    }, 50);
  });
}

function resolveDeleteConfirm(confirmed) {
  const backdrop = document.getElementById("delete-confirm-backdrop");
  if (backdrop) backdrop.classList.remove("open");
  if (deleteConfirmResolver) {
    const fn = deleteConfirmResolver;
    deleteConfirmResolver = null;
    fn(Boolean(confirmed));
  }
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (deleteConfirmResolver) {
      resolveDeleteConfirm(false);
      return;
    }
    closeImageLightbox();
    closePreventionBubble();
    closeEventBubble();
    closeAdminLoginModal();
    closeFirstPasswordModal();
    closePwaGuideModal();
    closePollSummaryModal();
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
  if (target === "prevention") {
    if (activePreventionId) closePreventionArticle();
    if (activePrevThemeId) closePreventionThemePage();
  }
  if (target === "agenda" && activeAgendaAlbumId) {
    closeAgendaEventAlbum();
  }
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  const targetSec = document.getElementById("sec-" + target);
  if (targetSec) targetSec.classList.add("active");

  const navHighlight = (target === "documents" || target === "sondages") ? "accueil" : target;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === navHighlight);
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
function hydratePublicDataFromCache() {
  if (!API_URL) return;
  try {
    const raw = localStorage.getItem(PUBLIC_DATA_CACHE_KEY);
    if (!raw) return;
    const cached = JSON.parse(raw);
    if (cached && typeof cached === "object") {
      appData = {
        ...createEmptyAppData(),
        ...cached,
        agenda: (cached.agenda || []).map(normalizeEventRecord),
        conseilMois: (cached.conseilMois && cached.conseilMois.trim()) ? cached.conseilMois : DEFAULT_CONSEIL_MOIS,
        menuSemaine: cached.menuSemaine || { titre: "", imageUrl: "", dateMaj: "" }
      };
      hasLoadedLiveData = true;
    }
  } catch (e) {
    // Cache local corrompu ignoré
  }
}

function applyPublicPayload(json) {
  if (!json) return;
  if (Array.isArray(json.documents)) hasServerDocuments = true;
  if (Array.isArray(json.sondages)) hasServerSondages = true;
  const nextData = {
    conseilMois: (json.conseilMois && json.conseilMois.trim()) ? json.conseilMois : (appData.conseilMois || DEFAULT_CONSEIL_MOIS),
    menuSemaine: json.menuSemaine || appData.menuSemaine || { titre: "", imageUrl: "", dateMaj: "" },
    flashInfo: json.flashInfo !== undefined ? json.flashInfo : (appData.flashInfo || ""),
    actualites: Array.isArray(json.actualites) ? json.actualites : (appData.actualites || []),
    agenda: Array.isArray(json.agenda) ? json.agenda.map(normalizeEventRecord) : (appData.agenda || []),
    prevention: Array.isArray(json.prevention) ? json.prevention : (appData.prevention || []),
    faq: Array.isArray(json.faq) ? json.faq : (appData.faq || []),
    ecoles: Array.isArray(json.ecoles) ? json.ecoles : (appData.ecoles || []),
    rpe: Array.isArray(json.rpe) ? json.rpe : (appData.rpe || []),
    documents: Array.isArray(json.documents) ? json.documents : (appData.documents || []),
    sondages: Array.isArray(json.sondages) ? json.sondages : (appData.sondages || [])
  };
  appData = nextData;
  hasLoadedLiveData = true;
  isLoadingPublicData = false;
  try {
    localStorage.setItem(PUBLIC_DATA_CACHE_KEY, JSON.stringify(nextData));
  } catch (e) {
    // Ignore storage quota errors
  }
  if (json.themeConfig) {
    applyRemoteThemeConfig(json.themeConfig);
  }
  renderAll();
}

const UNIQUE_VISIT_DATE_KEY = "aipe_unique_visit_date_v1";

function shouldCountUniqueVisitToday() {
  try {
    const todayIso = getLocalTodayIso();
    return localStorage.getItem(UNIQUE_VISIT_DATE_KEY) !== todayIso;
  } catch (e) {
    return false;
  }
}

function markUniqueVisitCountedToday() {
  try {
    localStorage.setItem(UNIQUE_VISIT_DATE_KEY, getLocalTodayIso());
  } catch (e) {}
}

async function fetchPublicData(attempt = 1) {
  if (!API_URL) return;
  isLoadingPublicData = true;
  const countUnique = shouldCountUniqueVisitToday();
  const uniqueParam = countUnique ? "&uniqueVisit=1" : "";
  try {
    const res = await fetch(`${API_URL}?action=getPublicData${uniqueParam}&_t=${Date.now()}`, {
      cache: "no-store"
    });
    const json = await res.json();
    if (json && json.status === "success") {
      if (countUnique) markUniqueVisitCountedToday();
      applyPublicPayload(json);
      return;
    }
    throw new Error("Réponse API incomplète");
  } catch (e) {
    if (attempt < 2) {
      setTimeout(() => fetchPublicData(attempt + 1), 1500);
      return;
    }
    isLoadingPublicData = false;
    if (!hasLoadedLiveData) {
      appData = JSON.parse(JSON.stringify(DEMO_DATA));
    }
    renderAll();
    console.warn("Synchronisation hors-ligne ou temporairement indisponible.");
  }
}

function renderAll() {
  updateAdminVisibility();
  renderFlashInfo();
  renderHome();
  renderEquipe();
  renderMenuSemaine();
  renderCalendarGrid();
  renderAgenda();
  renderPrevention();
  renderEchanges();
  renderDocuments();
  renderSondages();
  updateHomeQuickBadges();
}

const SUPER_ADMIN_ONLY_TABS = ["Actualites", "Prevention", "Ecoles", "RPE", "Documents", "Sondages", "themes"];

function isSuperAdminSession() {
  return Boolean(adminSession && String(adminSession.role || "").trim().toLowerCase() === "superadmin");
}

function formatAdminWelcomeText() {
  if (!adminSession) return "";
  const badge = isSuperAdminSession() ? "👑 SuperAdmin — Accès complet" : "🛡️ RPE_Admin — Gestion du quotidien";
  return `Connecté en tant que ${adminSession.nomAffiche} (${badge})`;
}

function updateAdminVisibility() {
  const isAdm = Boolean(adminSession);
  const isSuper = isSuperAdminSession();

  const headerBtn = document.getElementById("btn-admin-header");
  if (headerBtn) {
    headerBtn.textContent = isAdm ? `🔓 ${adminSession.nomAffiche}` : "🔒 RPE";
    headerBtn.classList.toggle("connected", isAdm);
  }

  const welcomeEl = document.getElementById("admin-welcome-msg");
  if (welcomeEl && isAdm) welcomeEl.textContent = formatAdminWelcomeText();

  // Réservé aux SuperAdmin uniquement
  const editConseilBtn = document.getElementById("btn-edit-conseil-home");
  if (editConseilBtn) editConseilBtn.classList.toggle("hidden", !isSuper);

  const addEquipeBtn = document.getElementById("btn-equipe-quick-add");
  if (addEquipeBtn) addEquipeBtn.classList.toggle("hidden", !isSuper);

  const addPrevBtn = document.getElementById("btn-prev-quick-add");
  if (addPrevBtn) addPrevBtn.classList.toggle("hidden", !isSuper);

  const addActuBtn = document.getElementById("btn-home-add-actu");
  if (addActuBtn) addActuBtn.classList.toggle("hidden", !isSuper);

  const addDocBtn = document.getElementById("btn-doc-quick-add");
  if (addDocBtn) addDocBtn.classList.toggle("hidden", !isSuper);

  const archiveToggle = document.getElementById("docs-archive-toggle-wrap");
  if (archiveToggle) {
    archiveToggle.classList.toggle("hidden", !isSuper);
    archiveToggle.style.display = isSuper ? "inline-flex" : "none";
  }

  const addPollBtn = document.getElementById("btn-poll-quick-add");
  if (addPollBtn) addPollBtn.classList.toggle("hidden", !isSuper);

  document.querySelectorAll('#admin-tabs-bar [data-superadmin-only="true"]').forEach(btn => {
    btn.classList.toggle("hidden", !isSuper);
  });

  // Ouvert à tous les RPE connectés (SuperAdmin + RPE_Admin) : gestion du quotidien
  const editMenuBtn = document.getElementById("btn-menu-quick-edit");
  if (editMenuBtn) editMenuBtn.classList.toggle("hidden", !isAdm);

  const addFaqBtn = document.getElementById("btn-faq-quick-add");
  if (addFaqBtn) addFaqBtn.classList.toggle("hidden", !isAdm);
}

// ================= 1. RENDU ACCUEIL =================
function renderHome() {
  const conseilEl = document.getElementById("home-conseil-text");
  if (conseilEl) {
    conseilEl.textContent = appData.conseilMois || DEFAULT_CONSEIL_MOIS;
  }

  const evContainer = document.getElementById("home-events-list");
  if (isLoadingPublicData && !hasLoadedLiveData) {
    evContainer.innerHTML = `<div class="card"><p style="color:var(--text-muted); font-size:0.9rem;">⏳ Chargement des prochains rendez-vous...</p></div>`;
  } else {
    const todayIso = getLocalTodayIso();
    const events = (appData.agenda || [])
      .map(normalizeEventRecord)
      .filter(ev => (ev.Date_Fin || ev.Date || "") >= todayIso)
      .sort((a, b) => String(a.Date + " " + (a.Heure || "")).localeCompare(String(b.Date + " " + (b.Heure || ""))))
      .slice(0, 3);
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
    `).join("") : `<p style="color:var(--text-muted); font-size:0.9rem;">Aucun événement à venir pour le moment.</p>`;
  }

  const actusContainer = document.getElementById("home-actus-list");
  if (isLoadingPublicData && !hasLoadedLiveData) {
    actusContainer.innerHTML = `<div class="card"><p style="color:var(--text-muted); font-size:0.9rem;">⏳ Chargement des actualités...</p></div>`;
  } else {
    const actus = [...(appData.actualites || [])].sort((a, b) => {
      const da = String(a.Date_Publication || a.Date_Pub || "").slice(0, 10);
      const db = String(b.Date_Publication || b.Date_Pub || "").slice(0, 10);
      if (db !== da) return db.localeCompare(da);
      return String(b.ID || "").localeCompare(String(a.ID || ""), undefined, { numeric: true });
    });
    actusContainer.innerHTML = actus.length ? actus.map(a => `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${escapeHtml(a.Titre)}</span>
          <span class="badge badge-mat">${escapeHtml(a.Categorie || "Info")}</span>
        </div>
        <p style="font-size:0.9rem; white-space:pre-line; margin-bottom:8px;">${escapeHtml(a.Contenu)}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <span style="font-size:0.76rem; color:var(--text-muted);">Publié le ${escapeHtml(formatIsoFr(a.Date_Publication || a.Date_Pub || ""))}</span>
          ${isSuperAdminSession() ? `
            <div class="admin-actions" style="margin-top:0;">
              <button type="button" class="btn-edit" onclick="editHomeActu('${escapeAttr(a.ID)}')">✏️ Modifier</button>
              <button type="button" class="btn-del" onclick="deleteHomeActu('${escapeAttr(a.ID)}')">🗑️ Supprimer</button>
            </div>
          ` : ""}
        </div>
      </div>
    `).join("") : `<div class="card"><p>Aucune actualité publiée pour le moment.</p></div>`;
  }
}

function toggleEditConseilHome(forceState) {
  const ed = document.getElementById("home-conseil-editor");
  const inp = document.getElementById("home-conseil-input");
  const show = forceState !== undefined ? forceState : ed.classList.contains("hidden");
  if (show && !isSuperAdminSession()) return;
  if (show) {
    inp.value = appData.conseilMois || DEFAULT_CONSEIL_MOIS;
    ed.classList.remove("hidden");
  } else {
    ed.classList.add("hidden");
  }
}

async function saveConseilFromHome() {
  if (!isSuperAdminSession()) return;
  const texte = document.getElementById("home-conseil-input").value.trim();
  if (!texte) return;
  const previous = appData.conseilMois;
  appData.conseilMois = texte;
  toggleEditConseilHome(false);
  renderHome();
  if (!API_URL) return;
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "updateConseilMois",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        texte
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
    } else {
      appData.conseilMois = previous;
      renderHome();
      alert("❌ " + (json.message || "Impossible d'enregistrer le conseil."));
    }
  } catch (err) {
    appData.conseilMois = previous;
    renderHome();
    alert("❌ Erreur de connexion lors de l'enregistrement du conseil.");
  }
}

function openQuickAddActu() {
  if (!isSuperAdminSession()) return;
  document.getElementById("home-actu-form-title").textContent = "➕ Publier une actualité";
  document.getElementById("home-actu-id").value = "";
  document.getElementById("home-actu-titre").value = "";
  document.getElementById("home-actu-contenu").value = "";
  document.getElementById("home-quick-actu-box").classList.remove("hidden");
}

function editHomeActu(id) {
  if (!isSuperAdminSession()) return;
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
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("home-actu-submit-btn");
  if (btn.disabled) return;
  btn.disabled = true;

  const id = document.getElementById("home-actu-id").value;
  const item = {
    Titre: document.getElementById("home-actu-titre").value,
    Categorie: document.getElementById("home-actu-cat").value,
    Contenu: document.getElementById("home-actu-contenu").value
  };

  const prevSnapshot = JSON.parse(JSON.stringify(appData.actualites || []));
  if (id) {
    appData.actualites = (appData.actualites || []).map(a => String(a.ID) === String(id) ? { ...a, ...item } : a);
  } else {
    appData.actualites = [
      { ID: "TEMP-" + Date.now(), ...item, Date_Pub: getLocalTodayIso(), Statut: "Actif", Auteur_RPE: adminSession.nomAffiche },
      ...(appData.actualites || [])
    ];
  }
  closeHomeActuBox();
  renderHome();
  btn.disabled = false;

  if (!API_URL) return;
  showSyncPill("⏳ Enregistrement de l'actualité...");
  try {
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
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Actualité publiée", true);
    } else {
      appData.actualites = prevSnapshot;
      renderHome();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de l'enregistrement."));
    }
  } catch (err) {
    appData.actualites = prevSnapshot;
    renderHome();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement de l'actualité.");
  }
}

async function deleteHomeActu(id) {
  if (!isSuperAdminSession()) return;
  const target = (appData.actualites || []).find(a => String(a.ID) === String(id));
  const ok = await confirmDeleteAction(`Actualité : ${target ? target.Titre : "cet élément"}`);
  if (!ok) return;
  const prevSnapshot = JSON.parse(JSON.stringify(appData.actualites || []));
  appData.actualites = (appData.actualites || []).filter(a => String(a.ID) !== String(id));
  renderHome();
  if (!API_URL) return;
  showSyncPill("⏳ Suppression...");
  try {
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
      showSyncPill("✅ Actualité supprimée", true);
    } else {
      appData.actualites = prevSnapshot;
      renderHome();
      hideSyncPill();
      alert("❌ " + (json.message || "Impossible de supprimer l'actualité."));
    }
  } catch (err) {
    appData.actualites = prevSnapshot;
    renderHome();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

// ================= 2. L'ÉQUIPE (LE BUREAU DE L'AIPE + LES AUTRES RPE) =================
const BUREAU_AIPE_MEMBERS = [
  {
    prenom: "Murielle",
    role: "Présidente",
    pole: "Association AIPE (Écoles & Collège)",
    poles: ["general", "taffarette", "college"],
    icon: "📣",
    colorClass: "c-rose",
    img: "./assets/equipe/murielle.jpg",
    missions: [
      "Représente l'association",
      "Anime et coordonne l'équipe",
      "Participe à la prise de décision",
      "Porte les projets de l'AIPE auprès des partenaires"
    ]
  },
  {
    prenom: "Virginie",
    role: "Vice-présidente",
    pole: "Collège",
    poles: ["college"],
    icon: "👥",
    colorClass: "c-cyan",
    img: "./assets/equipe/virginie.jpg",
    missions: [
      "Représente les familles du collège",
      "Participe à la prise de décision",
      "Soutient les actions et projets de l'AIPE"
    ]
  },
  {
    prenom: "Morgane",
    role: "Vice-présidente",
    pole: "Groupe scolaire de Taffarette (Élémentaire & Maternelle)",
    poles: ["taffarette"],
    icon: "🏫",
    colorClass: "c-green",
    img: "./assets/equipe/morgane.jpg",
    missions: [
      "Représente les familles du groupe scolaire de Taffarette",
      "Participe à la prise de décision",
      "Soutient les actions et projets de l'AIPE"
    ]
  },
  {
    prenom: "Nora",
    role: "Secrétaire",
    pole: "Collège",
    poles: ["college"],
    icon: "📝",
    colorClass: "c-orange",
    img: "./assets/equipe/nora.jpg",
    missions: [
      "Assure la gestion administrative de l'association (courriers, comptes rendus, documents…)",
      "Soutient la communication",
      "Travaille en lien avec les vice-présidentes"
    ]
  },
  {
    prenom: "Fanny",
    role: "Secrétaire",
    pole: "Groupe scolaire de Taffarette (Élémentaire & Maternelle)",
    poles: ["taffarette"],
    icon: "📝",
    colorClass: "c-berry",
    img: "./assets/equipe/fanny.jpg",
    missions: [
      "Assure la gestion administrative de l'association (courriers, comptes rendus, documents…)",
      "Soutient la communication",
      "Travaille en lien avec les vice-présidentes"
    ]
  },
  {
    prenom: "Claire",
    role: "Trésorière",
    pole: "Gestion financière AIPE",
    poles: ["general", "taffarette", "college"],
    icon: "💰",
    colorClass: "c-violet",
    img: "./assets/equipe/claire.jpg",
    missions: [
      "Gère la trésorerie de l'association",
      "Assure le suivi des dépenses et des recettes",
      "Prépare le bilan financier",
      "Travaille en lien avec le bureau pour la mise en place des projets"
    ]
  }
];

let currentBureauFilter = "all";

function setBureauFilter(pole, btnEl) {
  currentBureauFilter = pole || "all";
  document.querySelectorAll("#bureau-filter-bar .chip").forEach(btn => {
    btn.classList.remove("active");
  });
  if (btnEl) btnEl.classList.add("active");
  renderBureau();
}

function renderBureau() {
  const grid = document.getElementById("bureau-grid");
  if (!grid) return;
  const list = currentBureauFilter === "all"
    ? BUREAU_AIPE_MEMBERS
    : BUREAU_AIPE_MEMBERS.filter(m => m.poles.includes(currentBureauFilter));

  grid.innerHTML = list.map(m => {
    const caption = `${m.prenom} — ${m.role} (${m.pole})`;
    return `
      <article class="bureau-card ${escapeAttr(m.colorClass)}">
        <div class="portrait-paper-frame" role="button" tabindex="0" data-url="${escapeAttr(m.img)}" data-caption="${escapeAttr(caption)}" onclick="openImageLightboxFromEl(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openImageLightboxFromEl(this);}" title="Voir le portrait de ${escapeAttr(m.prenom)} en grand">
          <img src="${escapeAttr(m.img)}" alt="Portrait illustré de ${escapeAttr(m.prenom)}, ${escapeAttr(m.role)}" loading="lazy">
        </div>
        <div class="role-ribbon-wrap">
          <span class="role-icon-circle" aria-hidden="true">${m.icon}</span>
          <span class="role-pill">${escapeHtml(m.role)}</span>
        </div>
        <div class="pole-tag">${escapeHtml(m.pole)}</div>
        <div class="missions-paper">
          ${m.missions.map(item => `
            <div class="mission-item">
              <span class="mission-dot" aria-hidden="true"></span>
              <span>${escapeHtml(item)}</span>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "👤";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderEquipe() {
  renderBureau();
  const rpeEl = document.getElementById("rpe-list");
  if (!rpeEl) return;
  if (isLoadingPublicData && !hasLoadedLiveData) {
    rpeEl.innerHTML = `<div class="card"><p style="color:var(--text-muted);">⏳ Chargement de l'équipe AIPE...</p></div>`;
    return;
  }
  const rpes = appData.rpe || [];

  rpeEl.innerHTML = rpes.length ? rpes.map(r => {
    const safePhoto = safeUrl(r.Photo_Url, true);
    const avatarHtml = safePhoto
      ? `<img src="${escapeAttr(safePhoto)}" alt="Photo de ${escapeAttr(r.Prenom_Nom)}" class="rpe-id-photo" loading="lazy">`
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

        ${isSuperAdminSession() ? `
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

async function clearRpePhotoField() {
  if (!isSuperAdminSession()) return;
  const ok = await confirmDeleteAction("La photo de ce membre de l'équipe", "Vous pourrez toujours en importer une nouvelle ensuite.");
  if (!ok) return;
  document.getElementById("equipe-photo-url").value = "";
  updateEquipePhotoPreview("");
}

function openEquipeQuickForm(id) {
  if (!isSuperAdminSession()) return;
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

function compressImageDataUrl(dataUrl, maxDimension = 1400, quality = 0.84) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve({ dataUrl, mimeType: "image/jpeg", ext: "jpg" });
          return;
        }
        if (w > maxDimension || h > maxDimension) {
          if (w >= h) {
            h = Math.round((h * maxDimension) / w);
            w = maxDimension;
          } else {
            w = Math.round((w * maxDimension) / h);
            h = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve({ dataUrl: compressed, mimeType: "image/jpeg", ext: "jpg" });
      } catch (e) {
        resolve({ dataUrl, mimeType: "image/png", ext: "png" });
      }
    };
    img.onerror = () => resolve({ dataUrl, mimeType: "image/png", ext: "png" });
    img.src = dataUrl;
  });
}

async function uploadImageToDriveEndpoint(actionName, file, dataUrl, statusCallback) {
  if (!adminSession) return null;
  const maxDim = actionName === "uploadRpePhoto" ? 480 : 1400;
  const compressed = await compressImageDataUrl(dataUrl, maxDim, 0.84);
  if (!API_URL) {
    return compressed.dataUrl;
  }
  if (statusCallback) statusCallback("⏳ Envoi de l'image vers Google Drive...");
  try {
    const base64Data = compressed.dataUrl.split(",")[1];
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: actionName,
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        fileName: actionName + "_" + Date.now() + "." + compressed.ext,
        mimeType: compressed.mimeType || (file && file.type) || "image/jpeg",
        base64Data
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      return json.imageUrl;
    }
    alert("❌ " + (json.message || "Erreur lors de l'envoi de l'image."));
    return null;
  } catch (err) {
    alert("❌ Erreur de connexion lors de l'envoi de l'image vers Google Drive.");
    return null;
  }
}

function handleRpePhotoFileSelect(e) {
  if (!isSuperAdminSession()) return;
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
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("equipe-submit-btn");
  if (btn.disabled) return;
  btn.disabled = true;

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

  const prevSnapshot = JSON.parse(JSON.stringify(appData.rpe || []));
  const publicSafeItem = { ...item };
  delete publicSafeItem.Contact_Email;
  if (id) {
    appData.rpe = (appData.rpe || []).map(r => String(r.ID) === String(id) ? { ...r, ...publicSafeItem } : r);
  } else {
    appData.rpe = [...(appData.rpe || []), { ID: "TEMP-" + Date.now(), ...publicSafeItem, Statut: "Actif" }];
  }
  closeEquipeQuickForm();
  renderEquipe();
  btn.disabled = false;

  if (!API_URL) return;
  showSyncPill("⏳ Enregistrement du membre...");
  try {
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
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Équipe mise à jour !", true);
    } else {
      appData.rpe = prevSnapshot;
      renderEquipe();
      hideSyncPill();
      alert("❌ " + json.message);
    }
  } catch (err) {
    appData.rpe = prevSnapshot;
    renderEquipe();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement du membre.");
  }
}

async function deleteEquipeMember(id) {
  if (!isSuperAdminSession()) return;
  const pool = (adminDashboardData && adminDashboardData.rpe) ? adminDashboardData.rpe : (appData.rpe || []);
  const target = pool.find(m => String(m.ID) === String(id));
  const ok = await confirmDeleteAction(`Membre de l'équipe : ${target ? target.Prenom_Nom : "ce membre"}`);
  if (!ok) return;
  const prevSnapshot = JSON.parse(JSON.stringify(appData.rpe || []));
  appData.rpe = (appData.rpe || []).filter(r => String(r.ID) !== String(id));
  renderEquipe();
  if (!API_URL) return;
  showSyncPill("⏳ Suppression...");
  try {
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
      showSyncPill("✅ Membre supprimé", true);
    } else {
      appData.rpe = prevSnapshot;
      renderEquipe();
      hideSyncPill();
      alert("❌ " + (json.message || "Impossible de supprimer ce membre."));
    }
  } catch (err) {
    appData.rpe = prevSnapshot;
    renderEquipe();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

// ================= 3. MENU DE LA SEMAINE (COPIER-COLLER IMAGE + LIGHTBOX INTÉGRÉE) =================
function renderMenuSemaine() {
  const container = document.getElementById("menu-display-container");
  if (!container) return;
  const menu = appData.menuSemaine || {};
  const menuUrl = safeUrl(menu.imageUrl, true);
  const caption = menu.titre ? ("Menu cantine — " + menu.titre) : "Menu de la cantine scolaire";

  if (menuUrl) {
    container.innerHTML = `
      <div class="menu-sheet-card">
        ${menu.titre ? `<div class="menu-week-banner">📅 ${escapeHtml(menu.titre)}</div>` : ""}
        <div role="button" tabindex="0" data-url="${escapeAttr(menuUrl)}" data-caption="${escapeAttr(caption)}" onclick="openImageLightboxFromEl(this)" onkeydown="if(event.key==='Enter'||event.key===' ') openImageLightboxFromEl(this)" style="cursor:zoom-in; -webkit-touch-callout:none; user-select:none;" title="Agrandir le menu dans l'application">
          <img src="${escapeAttr(menuUrl)}" alt="Menu de la cantine scolaire" class="menu-poster-img" loading="lazy" draggable="false">
        </div>
        <p style="font-size:0.78rem; color:var(--primary-dark); font-weight:700; margin-top:8px;">
          🔍 Touchez l'image pour l'agrandir en plein écran
        </p>
        <div style="margin-top:10px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-wa-share" onclick="shareMenuOnWhatsApp()">📤 Partager le menu sur WhatsApp</button>
        </div>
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
  if (show && !adminSession) return;
  box.classList.toggle("hidden", !show);
  if (show) {
    const menu = appData.menuSemaine || {};
    document.getElementById("menu-titre-input").value = menu.titre || "";
    document.getElementById("menu-image-url-input").value = menu.imageUrl || "";
    const prev = document.getElementById("menu-editor-preview");
    const safeMenu = safeUrl(menu.imageUrl, true);
    prev.innerHTML = safeMenu
      ? `<img src="${escapeAttr(safeMenu)}" alt="Aperçu menu" style="max-width:240px; border-radius:10px; border:1px solid var(--border);">`
      : "";
  }
}

function handleMenuFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    const prev = document.getElementById("menu-editor-preview");
    prev.innerHTML = `<p style="font-size:0.84rem; color:var(--primary-dark); font-weight:700;">⏳ Optimisation et envoi du menu vers Google Drive...</p>`;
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

  const prevMenu = JSON.parse(JSON.stringify(appData.menuSemaine || {}));
  appData.menuSemaine = { titre, imageUrl, dateMaj: "Mis à jour à l'instant par " + adminSession.nomAffiche };
  toggleMenuEditor(false);
  renderMenuSemaine();

  if (!API_URL) return;
  showSyncPill("⏳ Publication du menu...");
  try {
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
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Menu publié !", true);
    } else {
      appData.menuSemaine = prevMenu;
      renderMenuSemaine();
      hideSyncPill();
      alert("❌ " + json.message);
    }
  } catch (err) {
    appData.menuSemaine = prevMenu;
    renderMenuSemaine();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la publication du menu.");
  }
}

// Initialisation unifiée des 3 zones de copier-coller (Prévention, Menu, Photo d'identité Équipe)
function initPasteZones() {
  // 1. Zone Prévention (ajout rapide)
  const prevZone = document.getElementById("prev-paste-zone");
  if (prevZone) {
    prevZone.addEventListener("paste", e => {
      const items = (e.clipboardData || e.originalEvent.clipboardData).items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          uploadPreventionImageFile(file, "quick");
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
      if (!isSuperAdminSession()) return;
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

function getFrenchHolidaysForYear(year) {
  const easter = computeEasterDate(year);
  const easterMon = getLocalTodayIso(addDays(easter, 1));
  const ascension = getLocalTodayIso(addDays(easter, 39));
  const pentecostMon = getLocalTodayIso(addDays(easter, 50));
  return {
    [`${year}-01-01`]: "Jour de l'An",
    [easterMon]: "Lundi de Pâques",
    [`${year}-05-01`]: "Fête du Travail",
    [`${year}-05-08`]: "Victoire 1945",
    [ascension]: "Ascension",
    [pentecostMon]: "Lundi de Pentecôte",
    [`${year}-07-14`]: "Fête Nationale",
    [`${year}-08-15`]: "Assomption",
    [`${year}-11-01`]: "Toussaint",
    [`${year}-11-11`]: "Armistice 1918",
    [`${year}-12-25`]: "Jour de Noël"
  };
}

function getHolidayForDate(isoStr) {
  if (!isoStr || isoStr.length < 10) return null;
  if (JOURS_FERIES[isoStr]) return JOURS_FERIES[isoStr];
  const yr = Number(isoStr.slice(0, 4));
  if (!yr) return null;
  return getFrenchHolidaysForYear(yr)[isoStr] || null;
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

function getFilteredAgendaEvents() {
  let list = (appData.agenda || []).map(normalizeEventRecord);
  if (currentAgendaFilter !== "Tous") {
    list = list.filter(ev => ev.Ecole === currentAgendaFilter);
  }
  return list;
}

function renderNextVacationBanner() {
  const banner = document.getElementById("agenda-next-vacation");
  if (!banner) return;
  const todayIso = getLocalTodayIso();
  const currentVac = VACANCES_ZONE_C.find(v => todayIso >= v.start && todayIso <= v.end);
  if (currentVac) {
    banner.innerHTML = `☀️ <strong>${escapeHtml(currentVac.label)}</strong> en cours (jusqu'au ${escapeHtml(formatIsoFr(currentVac.end))})`;
    return;
  }
  const nextVac = VACANCES_ZONE_C.find(v => v.start > todayIso);
  if (!nextVac) {
    banner.innerHTML = "";
    return;
  }
  const dNow = new Date(todayIso + "T12:00:00");
  const dStart = new Date(nextVac.start + "T12:00:00");
  const diffDays = Math.round((dStart - dNow) / 86400000);
  const delayTxt = diffDays === 1 ? "demain" : `dans ${diffDays} jours`;
  banner.innerHTML = `☀️ Prochaines vacances : <strong>${escapeHtml(nextVac.label)}</strong> (${delayTxt} — du ${escapeHtml(formatIsoFr(nextVac.start))} au ${escapeHtml(formatIsoFr(nextVac.end))})`;
}

function jumpCalendarToToday() {
  const now = new Date();
  calViewDate = new Date(now.getFullYear(), now.getMonth(), 1);
  selectedDateStr = getLocalTodayIso(now);
  renderCalendarGrid();
}

function setAgendaViewMode(mode) {
  agendaViewMode = mode === "list" ? "list" : "calendar";
  const calWrap = document.getElementById("agenda-calendar-wrapper");
  if (calWrap) calWrap.classList.toggle("hidden", agendaViewMode === "list");
  const btnCal = document.getElementById("btn-agenda-view-cal");
  const btnList = document.getElementById("btn-agenda-view-list");
  if (btnCal) btnCal.classList.toggle("active", agendaViewMode === "calendar");
  if (btnList) btnList.classList.toggle("active", agendaViewMode === "list");
}

function getEventCountdownBadge(ev, todayIso) {
  if (ev.Date_Fin < todayIso) return `<span class="badge badge-past">Passé</span>`;
  if (ev.Date <= todayIso && ev.Date_Fin >= todayIso) {
    return ev.Date === ev.Date_Fin
      ? `<span class="badge badge-countdown today">Aujourd'hui</span>`
      : `<span class="badge badge-countdown today">En cours</span>`;
  }
  const dNow = new Date(todayIso + "T12:00:00");
  const dStart = new Date(ev.Date + "T12:00:00");
  const diff = Math.round((dStart - dNow) / 86400000);
  if (diff === 1) return `<span class="badge badge-countdown today">Demain</span>`;
  if (diff <= 30) return `<span class="badge badge-countdown">Dans ${diff} j</span>`;
  return "";
}

function togglePastAgendaEvents() {
  showPastAgendaEvents = !showPastAgendaEvents;
  renderAgenda();
}

function escapeIcsText(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function downloadEventIcs(eventId) {
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  const startDateClean = ev.Date.replace(/-/g, "");
  const endDateClean = (ev.Date_Fin || ev.Date).replace(/-/g, "");
  const hasTime = /^\d{2}:\d{2}$/.test(ev.Heure || "");
  let dtStartLine = `DTSTART;VALUE=DATE:${startDateClean}`;
  let dtEndLine = "";
  if (hasTime) {
    const hStart = ev.Heure.replace(":", "") + "00";
    dtStartLine = `DTSTART:${startDateClean}T${hStart}`;
    if (/^\d{2}:\d{2}$/.test(ev.Heure_Fin || "")) {
      dtEndLine = `DTEND:${endDateClean}T${ev.Heure_Fin.replace(":", "")}00`;
    } else {
      const [hh, mm] = ev.Heure.split(":").map(Number);
      const endH = String((hh + 1) % 24).padStart(2, "0") + String(mm).padStart(2, "0") + "00";
      dtEndLine = `DTEND:${endDateClean}T${endH}`;
    }
  } else {
    const nextDay = addDays(new Date((ev.Date_Fin || ev.Date) + "T12:00:00"), 1);
    dtEndLine = `DTEND;VALUE=DATE:${getLocalTodayIso(nextDay).replace(/-/g, "")}`;
  }
  const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const desc = [ev.Description || "", ev.Modalites ? ("Modalités : " + ev.Modalites) : ""].filter(Boolean).join("\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AIPE Ferrieres-en-Brie//PWA//FR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:aipe-${String(ev.ID).replace(/[^a-zA-Z0-9-]/g, "")}@ferrieres-en-brie`,
    `DTSTAMP:${nowStamp}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(ev.Titre)}`,
    `LOCATION:${escapeIcsText(ev.Lieu || "Groupe scolaire de la Taffarette")}`,
    `DESCRIPTION:${escapeIcsText(desc)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `aipe-${ev.Date}-${String(ev.Titre || "evenement").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32)}.ics`;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 400);
}

function renderCalendarGrid() {
  renderNextVacationBanner();
  const labelEl = document.getElementById("cal-month-label");
  const gridEl = document.getElementById("cal-days-grid");
  if (!labelEl || !gridEl) return;

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  labelEl.textContent = calViewDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  const firstDayJs = new Date(year, month, 1).getDay();
  const startOffset = (firstDayJs + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = getLocalTodayIso();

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

  const events = getFilteredAgendaEvents()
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

    const nonEmptyCount = lanes.filter(Boolean).length;
    let eventsStackHtml = "";
    for (let l = 0; l < lanes.length; l++) {
      const entry = lanes[l];
      if (!entry) {
        eventsStackHtml += `<div class="cal-ev-pill" style="visibility:hidden;">&nbsp;</div>`;
        continue;
      }

      const { ev, isGlobalStart, isGlobalEnd, isVisualStart, isVisualEnd, spanCount } = entry;
      const pillClasses = ["cal-ev-pill", getEventPillClass(ev.Ecole)];
      const isSingleDay = spanCount === 1 && isGlobalStart && isGlobalEnd;
      const hasMultiDayBelow = lanes.slice(l + 1).some(
        other => other && (other.spanCount > 1 || !other.isGlobalStart || !other.isGlobalEnd)
      );

      if (spanCount > 1) {
        if (isVisualStart) pillClasses.push("span-start", "span-label-holder");
        else if (isVisualEnd) pillClasses.push("span-end", "span-continuation-text");
        else pillClasses.push("span-mid", "span-continuation-text");
      } else {
        if (!isGlobalStart && !isGlobalEnd) pillClasses.push("span-mid");
        else if (!isGlobalStart) pillClasses.push("span-end");
        else if (!isGlobalEnd) pillClasses.push("span-start");
      }

      if (isSingleDay && !hasMultiDayBelow) {
        if (nonEmptyCount === 1) pillClasses.push("cal-ev-wrap");
        else if (nonEmptyCount === 2) pillClasses.push("cal-ev-wrap-2");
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
  const dayEvents = getFilteredAgendaEvents().filter(ev => isEventOnDate(ev, selectedDateStr));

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
          <div class="form-group">
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; color:var(--primary-dark);">
              <input type="checkbox" name="Evenement_Annee" value="Oui">
              ⭐ Afficher dans « Les évènements de l'année » (avec page photos)
            </label>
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
  item.Evenement_Annee = formData.get("Evenement_Annee") === "Oui" ? "Oui" : "";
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
  renderCalendarGrid();
  renderAgenda();
}

function renderAgendaEventCard(ev, todayIso, isPast) {
  const photos = parseEventPhotos(ev);
  const showAlbumBtn = isEventOfTheYear(ev) || photos.length > 0;
  return `
    <div class="card event-card-clickable" style="${isPast ? "opacity:0.75;" : ""}" onclick="openEventBubble('${escapeAttr(ev.ID)}')">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
          ${getEventCountdownBadge(ev, todayIso)}
          ${getEcoleBadge(ev.Ecole)}
        </div>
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
      <div class="prev-card-footer-hint" style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span>🔍 Cliquer pour ouvrir le détail / Ajouter à mon agenda${adminSession ? " / Modifier" : ""}</span>
        ${showAlbumBtn ? `<button type="button" class="btn-edit" style="padding:4px 10px; font-size:0.76rem;" onclick="event.stopPropagation(); openAgendaEventAlbum('${escapeAttr(ev.ID)}')">📸 ${photos.length ? `Album (${photos.length})` : "Page photos →"}</button>` : ""}
      </div>
    </div>
  `;
}

function renderAgenda() {
  renderYearEventsSection();
  if (activeAgendaAlbumId) {
    renderAgendaEventAlbumPage();
  }
  const container = document.getElementById("agenda-list");
  if (!container) return;
  const todayIso = getLocalTodayIso();
  const list = getFilteredAgendaEvents();

  const upcoming = list
    .filter(ev => (ev.Date_Fin || ev.Date || "") >= todayIso)
    .sort((a, b) => String(a.Date + " " + (a.Heure || "")).localeCompare(String(b.Date + " " + (b.Heure || ""))));

  const past = list
    .filter(ev => (ev.Date_Fin || ev.Date || "") < todayIso)
    .sort((a, b) => String(b.Date + " " + (b.Heure || "")).localeCompare(String(a.Date + " " + (a.Heure || ""))));

  let html = "";
  if (upcoming.length) {
    let lastMonthKey = "";
    upcoming.forEach(ev => {
      const monthKey = String(ev.Date || "").slice(0, 7);
      if (monthKey && monthKey !== lastMonthKey) {
        lastMonthKey = monthKey;
        const mDate = new Date(monthKey + "-15T12:00:00");
        const mLabel = mDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
        html += `<h4 class="agenda-month-heading">🗓️ ${escapeHtml(mLabel)}</h4>`;
      }
      html += renderAgendaEventCard(ev, todayIso, false);
    });
  } else {
    html += `<div class="card"><p>Aucun événement à venir pour ce filtre.</p></div>`;
  }

  if (past.length) {
    html += `
      <button type="button" class="agenda-past-toggle" onclick="togglePastAgendaEvents()">
        ${showPastAgendaEvents ? "▲ Masquer les événements passés" : `📜 Voir les événements passés (${past.length})`}
      </button>
    `;
    if (showPastAgendaEvents) {
      html += `<div style="margin-top:10px;">${past.map(ev => renderAgendaEventCard(ev, todayIso, true)).join("")}</div>`;
    }
  }

  container.innerHTML = html;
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
        <div class="form-group">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; color:var(--primary-dark);">
            <input type="checkbox" name="Evenement_Annee" value="Oui" ${isEventOfTheYear(ev) ? "checked" : ""}>
            ⭐ Afficher dans « Les évènements de l'année » (page photos)
          </label>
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
      <div style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;">
        ${(isEventOfTheYear(ev) || parseEventPhotos(ev).length > 0 || adminSession) ? `
          <button type="button" class="btn-primary" style="padding:8px 13px; font-size:0.84rem;" onclick="closeEventBubble(); openAgendaEventAlbum('${escapeAttr(ev.ID)}')">📸 ${parseEventPhotos(ev).length ? `Voir l'album (${parseEventPhotos(ev).length} photo${parseEventPhotos(ev).length > 1 ? "s" : ""})` : "Ouvrir la page photos"}</button>
        ` : ""}
        <button type="button" class="btn-ics" onclick="downloadEventIcs('${escapeAttr(ev.ID)}')">📲 Ajouter à mon agenda (.ics)</button>
        <button type="button" class="btn-wa-share" onclick="shareEventOnWhatsApp('${escapeAttr(ev.ID)}')">📤 Partager WhatsApp</button>
      </div>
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
  item.Evenement_Annee = formData.get("Evenement_Annee") === "Oui" ? "Oui" : "Non";
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const existingEv = pool.find(x => String(x.ID).trim() === String(eventId).trim());
  if (existingEv && existingEv.Photos_Drive !== undefined) {
    item.Photos_Drive = existingEv.Photos_Drive;
  }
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
  } catch (err) {
    alert("❌ Erreur de connexion lors de la modification de l'événement.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "💾 Enregistrer les modifications";
    }
  }
}

async function deleteEventFromBubble(eventId) {
  if (!adminSession) return;
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const target = pool.find(ev => String(ev.ID).trim() === String(eventId).trim());
  const ok = await confirmDeleteAction(`Évènement agenda : ${target ? target.Titre : "cet évènement"}`);
  if (!ok) return;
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
    } else {
      alert("❌ " + (json.message || "Impossible de supprimer l'événement."));
    }
  } catch (err) {
    alert("❌ Erreur de connexion lors de la suppression de l'événement.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🗑️ Supprimer";
    }
  }
}

// ================= 5. PRÉVENTION : PAGE DÉDIÉE, RECHERCHE, GALERIE & ÉDITION DIRECTE =================
function getExistingPreventionThemes() {
  const fromCatalog = (typeof PREVENTION_THEMES_CATALOG !== "undefined")
    ? PREVENTION_THEMES_CATALOG.map(t => t.sheetThemeName || t.title)
    : [];
  const fromSheet = (appData.prevention || [])
    .map(p => String(p.Theme || "").trim())
    .filter(Boolean);
  return Array.from(new Set([...fromCatalog, ...fromSheet]));
}

function populatePrevThemeSelect(selectId, newInputId, selectedTheme) {
  const sel = document.getElementById(selectId);
  const newInp = document.getElementById(newInputId);
  if (!sel) return;
  const themes = getExistingPreventionThemes();
  const options = themes.map(th =>
    `<option value="${escapeAttr(th)}" ${selectedTheme === th ? "selected" : ""}>${escapeHtml(th)}</option>`
  );
  options.push(`<option value="__NEW__">➕ Créer un nouveau thème…</option>`);
  sel.innerHTML = options.join("");

  if (themes.length === 0) {
    sel.value = "__NEW__";
    if (newInp) {
      newInp.classList.remove("hidden");
      newInp.required = true;
      newInp.value = selectedTheme || "";
    }
  } else if (selectedTheme && !themes.includes(selectedTheme)) {
    sel.value = "__NEW__";
    if (newInp) {
      newInp.classList.remove("hidden");
      newInp.required = true;
      newInp.value = selectedTheme;
    }
  } else {
    sel.value = selectedTheme || themes[0];
    if (newInp) {
      newInp.classList.add("hidden");
      newInp.required = false;
      newInp.value = "";
    }
  }
}

function handlePrevThemeSelectChange(mode) {
  const sel = document.getElementById(mode === "detail" ? "prev-edit-theme-select" : "prev-quick-theme-select");
  const newInp = document.getElementById(mode === "detail" ? "prev-edit-theme-new" : "prev-quick-theme-new");
  if (!sel || !newInp) return;
  const isNew = sel.value === "__NEW__";
  newInp.classList.toggle("hidden", !isNew);
  newInp.required = isNew;
  if (isNew) newInp.focus();
}

function resolveSelectedPrevTheme(mode) {
  const sel = document.getElementById(mode === "detail" ? "prev-edit-theme-select" : "prev-quick-theme-select");
  const newInp = document.getElementById(mode === "detail" ? "prev-edit-theme-new" : "prev-quick-theme-new");
  if (!sel) return "";
  if (sel.value === "__NEW__") {
    return String(newInp ? newInp.value : "").trim();
  }
  return String(sel.value || "").trim();
}

function renderPrevImagePreviews(mode) {
  const arr = mode === "detail" ? editPrevImages : uploadedPrevImages;
  const hiddenInp = document.getElementById(mode === "detail" ? "prev-edit-images-input" : "prev-images-drive-input");
  const box = document.getElementById(mode === "detail" ? "prev-edit-paste-preview" : "prev-paste-preview");
  if (hiddenInp) hiddenInp.value = arr.join(",");
  if (!box) return;
  box.innerHTML = arr.map((url, idx) => `
    <div class="paste-thumb-wrap">
      <img src="${escapeAttr(url)}" alt="Aperçu ${idx + 1}" onclick="openImageLightbox('${escapeAttr(url)}', 'Aperçu image prévention')">
      <button type="button" class="paste-thumb-remove" title="Retirer cette image" onclick="removePrevUploadedImage('${mode}', ${idx})">×</button>
    </div>
  `).join("");
}

async function removePrevUploadedImage(mode, idx) {
  if (!isSuperAdminSession()) return;
  const ok = await confirmDeleteAction(`Illustration n°${idx + 1} de la fiche prévention`, "Elle sera retirée de la fiche lors de l'enregistrement.");
  if (!ok) return;
  if (mode === "detail") {
    editPrevImages.splice(idx, 1);
  } else {
    uploadedPrevImages.splice(idx, 1);
  }
  renderPrevImagePreviews(mode);
}

function uploadPreventionImageFile(file, mode) {
  if (!file || !isSuperAdminSession()) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    showSyncPill("⏳ Optimisation et envoi de l'image...");
    const url = await uploadImageToDriveEndpoint("uploadPreventionImage", file, ev.target.result);
    if (url) {
      if (mode === "detail") editPrevImages.push(url);
      else uploadedPrevImages.push(url);
      renderPrevImagePreviews(mode);
      showSyncPill("✅ Image ajoutée", true);
    } else {
      hideSyncPill();
    }
  };
  reader.readAsDataURL(file);
}

function handlePrevFileSelect(e, mode) {
  const files = e.target.files ? Array.from(e.target.files) : [];
  files.forEach(file => uploadPreventionImageFile(file, mode));
  e.target.value = "";
}

function setPreventionTheme(theme, btn) {
  currentPrevTheme = theme;
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
  }
  renderPrevention();
}

function setPreventionNiveau(niveau, btn) {
  currentPrevNiveau = niveau;
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
  }
  renderPrevention();
}

function setPreventionSearch(val) {
  currentPrevSearch = String(val || "").trim().toLowerCase();
  renderPrevention();
}

function matchesPrevNiveau(ficheNiveau, selectedNiveau) {
  if (selectedNiveau === "Tous") return true;
  const n = String(ficheNiveau || "Tous niveaux").toLowerCase();
  if (n.includes("tous")) return true;
  if (selectedNiveau === "Maternelle") return n.includes("matern");
  if (selectedNiveau === "Elementaire") return n.includes("elem") || n.includes("élém");
  return true;
}

const LEGACY_REDUNDANT_PREV_IDS = ["PREV-001", "PREV-002", "PREV-003", "PREV-004"];
const LEGACY_REDUNDANT_PREV_TITLES = [
  "les règles d'or de mon intimité",
  "la météo des émotions",
  "dire non au harcèlement et aux moqueries",
  "le réseau des adultes de confiance"
];

function isLegacyRedundantPrevPost(p) {
  if (!p) return false;
  const id = String(p.ID || "").trim().toUpperCase();
  if (LEGACY_REDUNDANT_PREV_IDS.includes(id)) return true;
  const title = String(p.Titre_Fiche || "").trim().toLowerCase();
  return LEGACY_REDUNDANT_PREV_TITLES.includes(title);
}

function getCustomRpePreventionPosts() {
  return (appData.prevention || []).filter(p => !isLegacyRedundantPrevPost(p));
}

function renderPreventionFilterBar() {
  const bar = document.getElementById("prevention-filter-bar");
  const customPosts = getCustomRpePreventionPosts();
  const themes = Array.from(new Set(customPosts.map(p => String(p.Theme || "").trim()).filter(Boolean)));
  if (currentPrevTheme !== "Tous" && !themes.includes(currentPrevTheme)) {
    currentPrevTheme = "Tous";
  }
  if (bar) {
    bar.innerHTML = `
      <button type="button" class="chip ${currentPrevTheme === "Tous" ? "active" : ""}" data-theme="Tous" onclick="setPreventionTheme(this.dataset.theme, this)">Tous thèmes</button>
      ${themes.map(th => `
        <button type="button" class="chip ${currentPrevTheme === th ? "active" : ""}" data-theme="${escapeAttr(th)}" onclick="setPreventionTheme(this.dataset.theme, this)">${escapeHtml(th)}</button>
      `).join("")}
    `;
  }
  populatePrevThemeSelect("prev-quick-theme-select", "prev-quick-theme-new", null);
}

function estimateReadingMinutes(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function renderPrevention() {
  renderPreventionThemesHub();
  if (activePrevThemeId && !activePreventionId) {
    renderPreventionThemePage();
  }
  renderPreventionFilterBar();
  const extraSection = document.getElementById("prev-rpe-extra-section");
  const container = document.getElementById("prevention-list");
  if (!container) return;

  if (activePreventionId) {
    renderPreventionDetailPage();
  }

  const allCustom = getCustomRpePreventionPosts();
  if (extraSection) {
    extraSection.classList.toggle("hidden", allCustom.length === 0);
  }
  if (allCustom.length === 0) {
    container.innerHTML = "";
    return;
  }

  let list = allCustom;
  if (currentPrevTheme !== "Tous") {
    list = list.filter(p => String(p.Theme || "").trim() === currentPrevTheme);
  }
  if (currentPrevNiveau !== "Tous") {
    list = list.filter(p => matchesPrevNiveau(p.Niveau, currentPrevNiveau));
  }
  if (currentPrevSearch) {
    list = list.filter(p => {
      const hay = `${p.Titre_Fiche || ""} ${p.Theme || ""} ${p.Niveau || ""} ${p.Contenu_Adulte_Enfant || ""} ${p.Ressource_Livre_Lien || ""}`.toLowerCase();
      return hay.includes(currentPrevSearch);
    });
  }

  container.innerHTML = list.length ? list.map(p => {
    const rawBody = String(p.Contenu_Adulte_Enfant || "");
    const excerpt = rawBody.slice(0, 140) + (rawBody.length > 140 ? "..." : "");
    const images = String(p.Images_Drive || "").split(",").map(s => safeUrl(s, true)).filter(Boolean);
    const attachments = String(p.Pieces_Jointes || "").split(",").map(s => safeUrl(s, false)).filter(Boolean);
    const mins = estimateReadingMinutes(rawBody);
    const metaPills = [
      `<span class="prev-meta-pill">🎯 ${escapeHtml(p.Niveau || "Tous niveaux")}</span>`,
      `<span class="prev-meta-pill">⏱️ ${mins} min</span>`,
      images.length ? `<span class="prev-meta-pill">🖼️ ${images.length} image${images.length > 1 ? "s" : ""}</span>` : "",
      attachments.length ? `<span class="prev-meta-pill">📎 ${attachments.length} lien${attachments.length > 1 ? "s" : ""}</span>` : "",
      p.Ressource_Livre_Lien ? `<span class="prev-meta-pill">📚 Ressource</span>` : ""
    ].filter(Boolean).join("");

    return `
      <div class="card event-card-clickable" onclick="openPreventionArticle('${escapeAttr(p.ID)}')">
        <div class="prev-card-inner">
          ${images.length ? `<img src="${escapeAttr(images[0])}" alt="${escapeAttr(p.Titre_Fiche)}" class="prev-card-thumb" loading="lazy">` : ""}
          <div style="flex:1; min-width:0;">
            <div class="card-header">
              <span class="card-title">${escapeHtml(p.Titre_Fiche)}</span>
              <span class="badge badge-mat">${escapeHtml(p.Theme)}</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text);">${escapeHtml(excerpt)}</p>
            <div class="prev-meta-pills">${metaPills}</div>
            <div class="prev-card-footer-hint">📖 Lire la fiche complète →</div>
          </div>
        </div>
      </div>
    `;
  }).join("") : `<div class="card"><p>Aucune fiche prévention trouvée pour ces critères.</p></div>`;
}

function trackPreventionConsultation() {
  if (!API_URL || adminSession) return;
  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "trackPreventionView" })
  }).catch(() => {});
}

function linkifyEscapedText(escapedText) {
  return escapedText.replace(/(https?:\/\/[^\s<]+)/g, url => {
    const clean = safeUrl(url, false);
    if (!clean) return url;
    return `<a href="${escapeAttr(clean)}" target="_blank" rel="noopener noreferrer" class="link-btn" style="text-decoration:underline; word-break:break-word;">${url}</a>`;
  });
}

function formatPreventionArticleBody(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  let html = "";
  let inList = false;

  const flushList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };

  lines.forEach(rawLine => {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      return;
    }
    const bulletMatch = /^([-•*]|\d+[.)])\s+(.+)$/.exec(line);
    if (bulletMatch) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${linkifyEscapedText(escapeHtml(bulletMatch[2]))}</li>`;
      return;
    }
    flushList();
    if (/^(côté enfant|mots pour|comment en parler|à dire|astuce|repère|conseil)/i.test(line)) {
      const colonIdx = line.indexOf(":");
      if (colonIdx !== -1 && colonIdx < 42) {
        const heading = escapeHtml(line.slice(0, colonIdx + 1));
        const rest = linkifyEscapedText(escapeHtml(line.slice(colonIdx + 1).trim()));
        html += `<div class="prev-callout-box"><strong>🗣️ ${heading}</strong> ${rest}</div>`;
      } else {
        html += `<div class="prev-callout-box"><strong>🗣️ ${linkifyEscapedText(escapeHtml(line))}</strong></div>`;
      }
      return;
    }
    html += `<p>${linkifyEscapedText(escapeHtml(line))}</p>`;
  });
  flushList();
  return html || `<p>${escapeHtml(rawText || "")}</p>`;
}

function formatResourceTextOrLink(rawVal) {
  const txt = String(rawVal || "").trim();
  if (!txt) return "";
  return linkifyEscapedText(escapeHtml(txt));
}

function openPreventionArticle(id, startInEditMode = false) {
  const pool = (adminDashboardData && adminDashboardData.prevention) ? adminDashboardData.prevention : (appData.prevention || []);
  const p = pool.find(item => String(item.ID).trim() === String(id).trim());
  if (!p) return;

  activePreventionId = String(p.ID);
  isEditingPreventionDetail = Boolean(startInEditMode && isSuperAdminSession());

  if (!isEditingPreventionDetail) {
    trackPreventionConsultation();
  }

  const listView = document.getElementById("prevention-list-view");
  const themeView = document.getElementById("prevention-theme-view");
  const detailView = document.getElementById("prevention-detail-view");
  if (listView) listView.classList.add("hidden");
  if (themeView) themeView.classList.add("hidden");
  if (detailView) detailView.classList.remove("hidden");

  try {
    history.replaceState(null, "", "#prevention-" + encodeURIComponent(activePreventionId));
  } catch (e) {}

  renderPreventionDetailPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openPreventionBubble(id) {
  openPreventionArticle(id, false);
}

function closePreventionArticle() {
  activePreventionId = null;
  isEditingPreventionDetail = false;
  const listView = document.getElementById("prevention-list-view");
  const themeView = document.getElementById("prevention-theme-view");
  const detailView = document.getElementById("prevention-detail-view");
  if (detailView) {
    detailView.classList.add("hidden");
    detailView.innerHTML = "";
  }
  if (activePrevThemeId && themeView) {
    themeView.classList.remove("hidden");
    renderPreventionThemePage();
    try {
      history.replaceState(null, "", "#prevention-theme-" + encodeURIComponent(activePrevThemeId));
    } catch (e) {}
    return;
  }
  if (listView) listView.classList.remove("hidden");
  if (String(window.location.hash || "").startsWith("#prevention-")) {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {}
  }
}

function sharePreventionArticle(id) {
  const pool = appData.prevention || [];
  const p = pool.find(item => String(item.ID).trim() === String(id).trim());
  const shareUrl = window.location.origin + window.location.pathname + "#prevention-" + encodeURIComponent(id);
  const title = p ? ("AIPE Ferrières-en-Brie — " + p.Titre_Fiche) : "Fiche Prévention AIPE";
  const text = p ? `Fiche prévention (${p.Theme}) : ${p.Titre_Fiche}` : "Découvrez cette fiche prévention AIPE";

  if (navigator.share) {
    navigator.share({ title, text, url: shareUrl }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      showSyncPill("🔗 Lien de la fiche copié !", true);
    }).catch(() => {
      prompt("Copiez ce lien pour partager la fiche :", shareUrl);
    });
  } else {
    prompt("Copiez ce lien pour partager la fiche :", shareUrl);
  }
}

function renderPreventionDetailPage() {
  const detailView = document.getElementById("prevention-detail-view");
  if (!detailView || !activePreventionId) return;

  const pool = (adminDashboardData && adminDashboardData.prevention) ? adminDashboardData.prevention : (appData.prevention || []);
  const p = pool.find(item => String(item.ID).trim() === String(activePreventionId).trim());
  if (!p) {
    closePreventionArticle();
    return;
  }

  const images = String(p.Images_Drive || "").split(",").map(s => safeUrl(s, true)).filter(Boolean);
  const attachments = String(p.Pieces_Jointes || "").split(",").map(s => safeUrl(s, false)).filter(Boolean);

  if (isEditingPreventionDetail && adminSession) {
    editPrevImages = [...images];
    detailView.innerHTML = `
      <div class="prev-detail-topbar">
        <button type="button" class="btn-back-prev" onclick="openPreventionArticle('${escapeAttr(p.ID)}', false)">← Annuler l'édition</button>
        <span class="badge badge-both">Mode édition RPE</span>
      </div>
      <div class="card" style="border:2px solid var(--primary);">
        <h3 style="color:var(--primary-dark); margin-bottom:12px;">✏️ Modifier la fiche Prévention</h3>
        <form id="prev-detail-edit-form" onsubmit="submitPrevDetailEdit(event, '${escapeAttr(p.ID)}')">
          <div class="form-row-2">
            <div class="form-group">
              <label>Thème *</label>
              <select id="prev-edit-theme-select" class="form-control" required onchange="handlePrevThemeSelectChange('detail')"></select>
              <input type="text" id="prev-edit-theme-new" class="form-control hidden" style="margin-top:6px;" placeholder="Nom du nouveau thème">
            </div>
            <div class="form-group">
              <label>Niveau *</label>
              <select name="Niveau" class="form-control" required>
                <option value="Tous niveaux" ${(!p.Niveau || p.Niveau === "Tous niveaux") ? "selected" : ""}>Tous niveaux</option>
                <option value="Maternelle" ${p.Niveau === "Maternelle" ? "selected" : ""}>Maternelle</option>
                <option value="Elementaire" ${p.Niveau === "Elementaire" ? "selected" : ""}>Élémentaire</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Titre de la fiche *</label>
            <input type="text" name="Titre_Fiche" class="form-control" value="${escapeHtml(p.Titre_Fiche || "")}" required>
          </div>
          <div class="form-group">
            <label>Contenu détaillé *</label>
            <textarea name="Contenu_Adulte_Enfant" class="form-control" rows="7" required>${escapeHtml(p.Contenu_Adulte_Enfant || "")}</textarea>
          </div>
          <div class="form-group">
            <label>Images / affiches (Ctrl+V ou sélection fichier)</label>
            <div id="prev-edit-paste-zone" class="paste-drop-zone" tabindex="0">
              📋 Cliquez ici et faites <strong>Ctrl+V</strong> pour ajouter une image<br>
              <input type="file" accept="image/*" multiple style="margin-top:6px; font-size:0.8rem;" onchange="handlePrevFileSelect(event, 'detail')">
            </div>
            <input type="hidden" name="Images_Drive" id="prev-edit-images-input" value="${escapeAttr(editPrevImages.join(","))}">
            <div id="prev-edit-paste-preview" class="paste-preview-grid"></div>
          </div>
          <div class="form-group">
            <label>Livre ou lien ressource (optionnel)</label>
            <input type="text" name="Ressource_Livre_Lien" class="form-control" value="${escapeHtml(p.Ressource_Livre_Lien || "")}">
          </div>
          <div class="form-group">
            <label>Liens complémentaires / PDF (séparés par des virgules)</label>
            <input type="text" name="Pieces_Jointes" class="form-control" value="${escapeHtml(p.Pieces_Jointes || "")}">
          </div>
          <div class="admin-actions">
            <button type="submit" id="prev-detail-save-btn" class="btn-primary">💾 Enregistrer les modifications</button>
            <button type="button" class="chip" onclick="openPreventionArticle('${escapeAttr(p.ID)}', false)">Annuler</button>
          </div>
        </form>
      </div>
    `;
    populatePrevThemeSelect("prev-edit-theme-select", "prev-edit-theme-new", p.Theme || "");
    renderPrevImagePreviews("detail");
    const editPasteZone = document.getElementById("prev-edit-paste-zone");
    if (editPasteZone) {
      editPasteZone.addEventListener("paste", e => {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf("image") !== -1) {
            uploadPreventionImageFile(items[i].getAsFile(), "detail");
          }
        }
      });
    }
    return;
  }

  const mins = estimateReadingMinutes(p.Contenu_Adulte_Enfant);
  const galleryHtml = images.length ? `
    <div class="card">
      <h4 style="color:var(--primary-dark); margin-bottom:4px;">🖼️ Supports visuels & illustrations</h4>
      <p style="font-size:0.8rem; color:var(--text-muted);">Touchez une image pour l'agrandir en plein écran.</p>
      <div class="prev-gallery-grid">
        ${images.map((url, idx) => `
          <div class="prev-gallery-item" data-url="${escapeAttr(url)}" data-caption="${escapeAttr(p.Titre_Fiche + " — Image " + (idx + 1))}" onclick="openImageLightboxFromEl(this)">
            <img src="${escapeAttr(url)}" alt="Illustration ${idx + 1} — ${escapeAttr(p.Titre_Fiche)}" loading="lazy" draggable="false">
            <div class="prev-gallery-hint">🔍 Agrandir</div>
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  const attachHtml = attachments.length ? `
    <div class="card">
      <h4 style="color:var(--primary-dark); margin-bottom:8px;">📎 Liens & documents complémentaires</h4>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${attachments.map((url, idx) => `
          <a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer" class="btn-edit" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:space-between;">
            <span>📄 Document / Ressource ${idx + 1}</span>
            <span>↗</span>
          </a>
        `).join("")}
      </div>
    </div>
  ` : "";

  const related = (appData.prevention || []).filter(item =>
    String(item.ID) !== String(p.ID) && String(item.Theme || "").trim() === String(p.Theme || "").trim()
  );

  const relatedHtml = related.length ? `
    <div style="margin-top:18px;">
      <h3 class="section-title">💛 Sur le même thème : ${escapeHtml(p.Theme)}</h3>
      <div class="prev-related-grid">
        ${related.map(rel => `
          <div class="card event-card-clickable" onclick="openPreventionArticle('${escapeAttr(rel.ID)}')">
            <div class="card-title" style="margin-bottom:4px;">${escapeHtml(rel.Titre_Fiche)}</div>
            <p style="font-size:0.78rem; color:var(--primary-dark); font-weight:700;">🎯 ${escapeHtml(rel.Niveau || "Tous niveaux")}</p>
            <div class="prev-card-footer-hint">📖 Ouvrir →</div>
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  detailView.innerHTML = `
    <div class="prev-detail-topbar">
      <button type="button" class="btn-back-prev" onclick="closePreventionArticle()">← Retour aux fiches</button>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn-edit" onclick="sharePreventionArticle('${escapeAttr(p.ID)}')">📤 Partager</button>
        <button type="button" class="btn-wa-share" onclick="sharePreventionOnWhatsApp('${escapeAttr(p.ID)}')">💬 WhatsApp</button>
        ${isSuperAdminSession() ? `
          <button type="button" class="btn-edit" onclick="openPreventionArticle('${escapeAttr(p.ID)}', true)">✏️ Modifier</button>
          <button type="button" class="btn-del" onclick="deletePreventionFromDetail('${escapeAttr(p.ID)}')">🗑️ Supprimer</button>
        ` : ""}
      </div>
    </div>

    <div class="prev-article-hero">
      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
        <span class="badge badge-mat">${escapeHtml(p.Theme)}</span>
        <span class="badge badge-both">🎯 ${escapeHtml(p.Niveau || "Tous niveaux")}</span>
        <span class="prev-meta-pill">⏱️ ${mins} min de lecture</span>
      </div>
      <h2 class="prev-article-title">${escapeHtml(p.Titre_Fiche)}</h2>
      ${p.Auteur_RPE ? `<p style="font-size:0.78rem; color:var(--text-muted);">Préparé par ${escapeHtml(p.Auteur_RPE)} — AIPE Ferrières-en-Brie</p>` : ""}
    </div>

    <article class="prev-article-body">
      ${formatPreventionArticleBody(p.Contenu_Adulte_Enfant)}
    </article>

    ${galleryHtml}

    ${p.Ressource_Livre_Lien ? `
      <div class="card" style="background:var(--primary-light); border-color:#B6E0E7;">
        <h4 style="color:var(--primary-dark); margin-bottom:6px;">📚 Ressource & lecture recommandée</h4>
        <p style="font-size:0.9rem; color:var(--text);">${formatResourceTextOrLink(p.Ressource_Livre_Lien)}</p>
      </div>
    ` : ""}

    ${attachHtml}
    ${relatedHtml}
  `;
}

async function submitPrevDetailEdit(e, id) {
  e.preventDefault();
  if (!isSuperAdminSession()) return;
  const themeVal = resolveSelectedPrevTheme("detail");
  if (!themeVal) {
    alert("⚠️ Merci de choisir ou saisir un thème.");
    return;
  }
  const fd = Object.fromEntries(new FormData(e.target).entries());
  const item = {
    Theme: themeVal,
    Niveau: fd.Niveau,
    Titre_Fiche: fd.Titre_Fiche,
    Contenu_Adulte_Enfant: fd.Contenu_Adulte_Enfant,
    Images_Drive: editPrevImages.join(","),
    Ressource_Livre_Lien: fd.Ressource_Livre_Lien || "",
    Pieces_Jointes: fd.Pieces_Jointes || ""
  };

  const prevSnapshot = JSON.parse(JSON.stringify(appData.prevention || []));
  appData.prevention = (appData.prevention || []).map(p => String(p.ID) === String(id) ? { ...p, ...item } : p);
  if (adminDashboardData && adminDashboardData.prevention) {
    adminDashboardData.prevention = adminDashboardData.prevention.map(p => String(p.ID) === String(id) ? { ...p, ...item } : p);
  }
  isEditingPreventionDetail = false;
  renderPrevention();

  if (!API_URL) return;
  showSyncPill("⏳ Enregistrement de la fiche...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "editItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Prevention",
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Fiche mise à jour !", true);
    } else {
      appData.prevention = prevSnapshot;
      renderPrevention();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de la modification."));
    }
  } catch (err) {
    appData.prevention = prevSnapshot;
    renderPrevention();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la modification de la fiche.");
  }
}

async function deletePreventionFromDetail(id) {
  if (!isSuperAdminSession()) return;
  const target = (appData.prevention || []).find(p => String(p.ID) === String(id));
  const ok = await confirmDeleteAction(`Fiche prévention : ${target ? target.Titre_Fiche : "cette fiche"}`);
  if (!ok) return;
  const prevSnapshot = JSON.parse(JSON.stringify(appData.prevention || []));
  appData.prevention = (appData.prevention || []).filter(p => String(p.ID) !== String(id));
  closePreventionArticle();
  renderPrevention();
  if (!API_URL) return;
  showSyncPill("⏳ Suppression...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Prevention",
        id
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Fiche supprimée", true);
    } else {
      appData.prevention = prevSnapshot;
      renderPrevention();
      hideSyncPill();
      alert("❌ " + (json.message || "Impossible de supprimer cette fiche."));
    }
  } catch (err) {
    appData.prevention = prevSnapshot;
    renderPrevention();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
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
  if (show && !isSuperAdminSession()) return;
  box.classList.toggle("hidden", !show);
  if (show) {
    uploadedPrevImages = [];
    populatePrevThemeSelect("prev-quick-theme-select", "prev-quick-theme-new", null);
    renderPrevImagePreviews("quick");
  }
}

async function submitPrevQuickForm(e) {
  e.preventDefault();
  if (!isSuperAdminSession()) return;
  const themeVal = resolveSelectedPrevTheme("quick");
  if (!themeVal) {
    alert("⚠️ Merci de choisir ou saisir un thème.");
    return;
  }
  const fd = Object.fromEntries(new FormData(e.target).entries());
  const item = {
    Theme: themeVal,
    Niveau: fd.Niveau,
    Titre_Fiche: fd.Titre_Fiche,
    Contenu_Adulte_Enfant: fd.Contenu_Adulte_Enfant,
    Images_Drive: uploadedPrevImages.join(","),
    Ressource_Livre_Lien: fd.Ressource_Livre_Lien || "",
    Pieces_Jointes: fd.Pieces_Jointes || ""
  };

  const prevSnapshot = JSON.parse(JSON.stringify(appData.prevention || []));
  const tempId = "TEMP-" + Date.now();
  appData.prevention = [
    ...(appData.prevention || []),
    { ID: tempId, ...item, Statut: "Actif", Auteur_RPE: adminSession.nomAffiche }
  ];
  e.target.reset();
  togglePrevQuickAdd(false);
  renderPrevention();

  if (!API_URL) return;
  showSyncPill("⏳ Publication de la fiche...");
  try {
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
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Fiche prévention publiée !", true);
    } else {
      appData.prevention = prevSnapshot;
      renderPrevention();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de la publication de la fiche."));
    }
  } catch (err) {
    appData.prevention = prevSnapshot;
    renderPrevention();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la publication de la fiche.");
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
  } catch (err) {
    alert("❌ Impossible d'envoyer votre question pour le moment. Vérifiez votre connexion et réessayez.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Envoyer ma question aux RPE";
  }
}

function renderEchanges() {
  const faqEl = document.getElementById("faq-list");
  if (isLoadingPublicData && !hasLoadedLiveData) {
    faqEl.innerHTML = `<div class="card"><p style="color:var(--text-muted);">⏳ Chargement de la FAQ...</p></div>`;
  } else {
    const faqs = appData.faq || [];
    faqEl.innerHTML = faqs.length ? faqs.map(f => {
      const linkUrl = safeUrl(f.Ressource_Lien, false);
      return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">❓ ${escapeHtml(f.Question)}</span>
          <span class="badge badge-both">${escapeHtml(f.Categorie || "Info")}</span>
        </div>
        <p style="font-size:0.9rem; white-space:pre-line;">${escapeHtml(f.Reponse)}</p>
        ${linkUrl ? `<p style="margin-top:8px;"><a href="${escapeAttr(linkUrl)}" target="_blank" rel="noopener noreferrer" class="link-btn">🔗 Lien utile →</a></p>` : ""}
        ${adminSession ? `
          <div class="admin-actions" style="margin-top:10px; padding-top:8px; border-top:1px solid var(--border);">
            <button type="button" class="btn-edit" onclick="openFaqQuickForm('${escapeAttr(f.ID)}')">✏️ Modifier</button>
            <button type="button" class="btn-del" onclick="deleteFaqFromPage('${escapeAttr(f.ID)}')">🗑️ Supprimer</button>
          </div>
        ` : ""}
      </div>
    `;
    }).join("") : `<div class="card"><p>Aucune question publiée dans la FAQ pour le moment.</p></div>`;
  }

  const ecolesEl = document.getElementById("ecoles-list");
  if (isLoadingPublicData && !hasLoadedLiveData) {
    ecolesEl.innerHTML = `<div class="card"><p style="color:var(--text-muted);">⏳ Chargement des contacts utiles...</p></div>`;
  } else {
    const ecoles = appData.ecoles || [];
    ecolesEl.innerHTML = ecoles.map(ec => {
      const mailClean = String(ec.Email || "").trim();
      const mailHref = mailClean && mailClean.includes("@") ? safeUrl("mailto:" + mailClean, false) : "";
      return `
      <div class="card">
        <h4 style="color:var(--primary-dark); margin-bottom:6px;">🏫 ${escapeHtml(ec.Etablissement)}</h4>
        <p style="font-size:0.86rem;">📍 ${escapeHtml(ec.Adresse)}${ec.Telephone ? ` • 📞 ${escapeHtml(ec.Telephone)}` : ""}</p>
        ${mailHref ? `<p style="font-size:0.86rem; margin-top:4px;">✉️ <a href="${escapeAttr(mailHref)}" class="link-btn">${escapeHtml(mailClean)}</a></p>` : ""}
        ${ec.Horaires ? `<p style="font-size:0.86rem; margin-top:4px;">🕒 ${escapeHtml(ec.Horaires)}</p>` : ""}
        ${ec.Infos_Utiles ? `<p style="font-size:0.84rem; color:var(--text-muted); margin-top:4px;">ℹ️ ${escapeHtml(ec.Infos_Utiles)}</p>` : ""}
        ${ec.Contacts_Institutionnels ? `<p style="font-size:0.83rem; color:var(--primary-dark); margin-top:5px;">🏛️ ${escapeHtml(ec.Contacts_Institutionnels)}</p>` : ""}
      </div>
    `;
    }).join("");
  }
}

function openFaqQuickForm(id) {
  if (!adminSession) return;
  const box = document.getElementById("faq-quick-box");
  if (!box) return;
  const pool = (adminDashboardData && adminDashboardData.faq) ? adminDashboardData.faq : (appData.faq || []);
  const f = id ? pool.find(item => String(item.ID).trim() === String(id).trim()) : null;
  document.getElementById("faq-quick-title").textContent = f ? "✏️ Modifier la question FAQ" : "➕ Ajouter une question FAQ";
  document.getElementById("faq-quick-id").value = f ? f.ID : "";
  document.getElementById("faq-quick-cat").value = f ? (f.Categorie || "Vie scolaire") : "Vie scolaire";
  document.getElementById("faq-quick-question").value = f ? (f.Question || "") : "";
  document.getElementById("faq-quick-reponse").value = f ? (f.Reponse || "") : "";
  document.getElementById("faq-quick-lien").value = f ? (f.Ressource_Lien || "") : "";
  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeFaqQuickForm() {
  const box = document.getElementById("faq-quick-box");
  if (box) box.classList.add("hidden");
}

async function submitFaqQuickForm(e) {
  e.preventDefault();
  if (!adminSession) return;
  const id = document.getElementById("faq-quick-id").value;
  const item = {
    Categorie: document.getElementById("faq-quick-cat").value.trim() || "Vie scolaire",
    Question: document.getElementById("faq-quick-question").value.trim(),
    Reponse: document.getElementById("faq-quick-reponse").value.trim(),
    Ressource_Lien: document.getElementById("faq-quick-lien").value.trim()
  };

  const prevSnapshot = JSON.parse(JSON.stringify(appData.faq || []));
  if (id) {
    appData.faq = (appData.faq || []).map(f => String(f.ID) === String(id) ? { ...f, ...item } : f);
  } else {
    appData.faq = [...(appData.faq || []), { ID: "TEMP-" + Date.now(), ...item, Statut: "Actif", Auteur_RPE: adminSession.nomAffiche }];
  }
  closeFaqQuickForm();
  renderEchanges();

  if (!API_URL) return;
  showSyncPill("⏳ Enregistrement de la FAQ...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: id ? "editItem" : "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "FAQ",
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ FAQ enregistrée !", true);
    } else {
      appData.faq = prevSnapshot;
      renderEchanges();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de l'enregistrement de la FAQ."));
    }
  } catch (err) {
    appData.faq = prevSnapshot;
    renderEchanges();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement de la FAQ.");
  }
}

async function deleteFaqFromPage(id) {
  if (!adminSession) return;
  const target = (appData.faq || []).find(f => String(f.ID) === String(id));
  const ok = await confirmDeleteAction(`Question FAQ : ${target ? target.Question : "cette question"}`);
  if (!ok) return;
  const prevSnapshot = JSON.parse(JSON.stringify(appData.faq || []));
  appData.faq = (appData.faq || []).filter(f => String(f.ID) !== String(id));
  renderEchanges();
  if (!API_URL) return;
  showSyncPill("⏳ Suppression...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "FAQ",
        id
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ FAQ supprimée", true);
    } else {
      appData.faq = prevSnapshot;
      renderEchanges();
      hideSyncPill();
      alert("❌ " + (json.message || "Impossible de supprimer cette FAQ."));
    }
  } catch (err) {
    appData.faq = prevSnapshot;
    renderEchanges();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

// ================= 7. ADMINISTRATION RPE =================
function selectAdminTabByName(tabName) {
  const safeTab = (SUPER_ADMIN_ONLY_TABS.includes(tabName) && !isSuperAdminSession()) ? "questions" : tabName;
  currentAdminTab = safeTab;
  const bar = document.getElementById("admin-tabs-bar");
  if (bar) {
    bar.querySelectorAll(".chip").forEach(btn => {
      const onclickStr = btn.getAttribute("onclick") || "";
      btn.classList.toggle("active", onclickStr.includes(`'${safeTab}'`));
    });
  }
  renderAdminTab(safeTab);
}

function renderAdminStats() {
  const bar = document.getElementById("admin-stats-bar");
  if (!bar) return;
  if (!adminSession || !adminDashboardData || !Array.isArray(adminDashboardData.stats)) {
    bar.innerHTML = "";
    return;
  }
  const findStat = (cle, fallback = "0") => {
    const row = adminDashboardData.stats.find(s => String(s.Cle || "").trim() === cle);
    return row && row.Valeur !== "" && row.Valeur !== undefined ? String(row.Valeur) : fallback;
  };
  const todayIso = getLocalTodayIso();
  const statDate = findStat("Visites_Jour_Date", "").trim();
  const visitesJour = (statDate === todayIso) ? findStat("Visites_Uniques_Jour", "0") : "0";
  const visitesCumul = findStat("Visites_Totales", "0");
  const questions = findStat("Questions_Recues", "0");
  const prevViews = findStat("Consultations_Prevention", "0");

  let histHtml = "";
  try {
    const rawHist = findStat("Visites_Historique_Jours", "");
    if (rawHist) {
      const parsed = JSON.parse(rawHist);
      if (parsed && typeof parsed === "object") {
        const lastDays = Object.keys(parsed).sort().slice(-7).reverse();
        if (lastDays.length) {
          histHtml = `
            <div class="admin-daily-visits-strip">
              <span>📊 <strong>Visiteurs uniques / jour (7 derniers jours) :</strong></span>
              ${lastDays.map(d => {
                const p = d.split("-");
                const lbl = p.length === 3 ? `${p[2]}/${p[1]}` : d;
                return `<span class="admin-daily-chip">${escapeHtml(lbl)} : ${escapeHtml(String(parsed[d]))}</span>`;
              }).join("")}
            </div>
          `;
        }
      }
    }
  } catch (e) {}

  bar.innerHTML = `
    <div class="admin-stat-pill">
      <div class="admin-stat-val">📅 ${escapeHtml(visitesJour)}</div>
      <div class="admin-stat-lbl">Visiteurs uniques aujourd'hui</div>
    </div>
    <div class="admin-stat-pill">
      <div class="admin-stat-val">👥 ${escapeHtml(visitesCumul)}</div>
      <div class="admin-stat-lbl">Visites uniques (cumul)</div>
    </div>
    <div class="admin-stat-pill">
      <div class="admin-stat-val">💬 ${escapeHtml(questions)}</div>
      <div class="admin-stat-lbl">Questions reçues</div>
    </div>
    <div class="admin-stat-pill">
      <div class="admin-stat-val">💛 ${escapeHtml(prevViews)}</div>
      <div class="admin-stat-lbl">Lectures prévention</div>
    </div>
    ${histHtml}
  `;
}

function openAdminGate() {
  if (adminSession) {
    navigateTo("admin");
    renderAdminStats();
    selectAdminTabByName(currentAdminTab || "questions");
    return;
  }
  document.getElementById("admin-login-backdrop").classList.add("open");
}

const PWD_EYE_OPEN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const PWD_EYE_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

function togglePasswordVisibility(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const showing = inp.type === "text";
  inp.type = showing ? "password" : "text";
  if (btn) {
    btn.innerHTML = showing ? PWD_EYE_OPEN_SVG : PWD_EYE_OFF_SVG;
    btn.setAttribute("aria-label", showing ? "Afficher le mot de passe" : "Masquer le mot de passe");
    btn.setAttribute("aria-pressed", showing ? "false" : "true");
  }
}

function resetPasswordFieldsIn(container) {
  if (!container) return;
  container.querySelectorAll('.pwd-input-wrap input').forEach(inp => { inp.type = "password"; });
  container.querySelectorAll('.pwd-toggle-btn').forEach(btn => {
    btn.innerHTML = PWD_EYE_OPEN_SVG;
    btn.setAttribute("aria-label", "Afficher le mot de passe");
    btn.setAttribute("aria-pressed", "false");
  });
}

function closeAdminLoginModal() {
  const backdrop = document.getElementById("admin-login-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    resetPasswordFieldsIn(backdrop);
  }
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
      adminSession = { identifiant, motDePasse, nomAffiche: identifiant || "Admin RPE (Démo)", role: "SuperAdmin" };
      adminDashboardData = {
        actualites: appData.actualites,
        agenda: appData.agenda,
        prevention: appData.prevention,
        faq: appData.faq,
        questions: [],
        ecoles: appData.ecoles,
        rpe: appData.rpe,
        stats: []
      };
      closeAdminLoginModal();
      document.getElementById("admin-welcome-msg").textContent = formatAdminWelcomeText();
      renderAll();
      renderAdminStats();
      navigateTo("admin");
      selectAdminTabByName("questions");
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ action: "loginAdmin", identifiant, motDePasse })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminSession = {
        identifiant,
        motDePasse,
        nomAffiche: json.admin.nomAffiche,
        role: json.admin.role,
        mustChangePassword: json.admin.mustChangePassword
      };
      try {
        sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession));
      } catch (se) {}
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      closeAdminLoginModal();
      document.getElementById("admin-welcome-msg").textContent = formatAdminWelcomeText();
      renderAll();
      renderAdminStats();
      navigateTo("admin");
      selectAdminTabByName("questions");
      if (shouldPromptFirstPasswordChange(adminSession)) {
        openFirstPasswordModal();
      }
    } else {
      alert("❌ " + json.message);
    }
  } catch (err) {
    alert("❌ Erreur de connexion au serveur RPE. Vérifiez votre accès internet et réessayez.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Se connecter";
  }
}

function logoutAdmin() {
  adminSession = null;
  adminDashboardData = null;
  previewThemeId = null;
  isEditingPreventionDetail = false;
  currentAdminTab = "questions";
  try {
    sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  } catch (se) {}
  closeHomeActuBox();
  closeEquipeQuickForm();
  closeFaqQuickForm();
  closeDocQuickForm();
  closePollQuickForm();
  closeFirstPasswordModal();
  toggleFlashInfoEditor(false);
  toggleMenuEditor(false);
  togglePrevQuickAdd(false);
  toggleEditConseilHome(false);
  renderAdminStats();
  applyCurrentTheme();
  renderAll();
  if (API_URL) fetchPublicData();
  navigateTo("accueil");
}

function switchAdminTab(tab, btn) {
  if (!adminSession) return;
  if (SUPER_ADMIN_ONLY_TABS.includes(tab) && !isSuperAdminSession()) {
    alert("🔒 Cet espace est réservé aux SuperAdmin.");
    return;
  }
  currentAdminTab = tab;
  btn.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderAdminTab(tab);
}

function renderAdminTab(tab) {
  const box = document.getElementById("admin-tab-content");
  if (!box || !adminDashboardData || !adminSession) return;
  if (SUPER_ADMIN_ONLY_TABS.includes(tab) && !isSuperAdminSession()) {
    tab = "questions";
    currentAdminTab = "questions";
  }

  if (tab === "themes") {
    renderAdminThemesTab(box);
    return;
  }
  if (tab === "activite") {
    renderAdminActivityTab(box);
    return;
  }
  if (tab === "compte") {
    renderAdminAccountTab(box);
    return;
  }

  if (tab === "questions") {
    const qs = adminDashboardData.questions || [];
    box.innerHTML = qs.length ? qs.map(q => {
      const pseudo = q.Pseudo_Optionnel || q.Pseudo || "Anonyme";
      const statut = q.Statut_Moderation || q.Statut || "En attente";
      return `
      <div class="card">
        <div class="card-header">
          <strong>${escapeHtml(pseudo)} (${escapeHtml(q.Ecole || "")})</strong>
          <span class="badge ${statut === 'Traité' ? 'badge-both' : 'badge-elem'}">${escapeHtml(statut)}</span>
        </div>
        <p style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(q.Question)}</p>
        <form onsubmit="submitAdminAnswer(event, '${escapeAttr(q.ID)}')">
          <div class="form-group">
            <label>Réponse des RPE</label>
            <textarea name="reponse" class="form-control" rows="2" required>${escapeHtml(q.Reponse_RPE || "")}</textarea>
          </div>
          <div class="form-row-2" style="align-items:center; margin-bottom:8px;">
            <label style="font-size:0.82rem; display:flex; align-items:center; gap:6px; margin-bottom:0;">
              <input type="checkbox" name="publierFAQ" checked> Publier dans la FAQ publique
            </label>
            <select name="categorieFAQ" class="form-control" style="padding:6px 10px; font-size:0.82rem;">
              <option value="Vie scolaire">Catégorie FAQ : Vie scolaire</option>
              <option value="Cantine / Périscolaire">Catégorie FAQ : Cantine / Périscolaire</option>
              <option value="Rôle des RPE">Catégorie FAQ : Rôle des RPE</option>
              <option value="Événements AIPE">Catégorie FAQ : Événements AIPE</option>
              <option value="Info">Catégorie FAQ : Info</option>
            </select>
          </div>
          <div class="admin-actions">
            <button type="submit" class="btn-primary">💾 Enregistrer la réponse</button>
            <button type="button" class="btn-del" onclick="adminDeleteItem('Boite_Questions', '${escapeAttr(q.ID)}')">🗑️ Supprimer</button>
          </div>
        </form>
      </div>
    `;
    }).join("") : `<div class="card"><p>Aucune question reçue pour le moment.</p></div>`;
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
  if (!adminSession || !adminDashboardData) return;
  if (SUPER_ADMIN_ONLY_TABS.includes(table) && !isSuperAdminSession()) {
    alert("🔒 Cette action est réservée aux SuperAdmin.");
    return;
  }
  const slot = document.getElementById("admin-item-editor-slot");
  if (!slot) return;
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
      <div class="form-group">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; color:var(--primary-dark);">
          <input type="checkbox" name="Evenement_Annee" value="Oui" ${(id ? isEventOfTheYear(item) : false) ? "checked" : ""}>
          ⭐ Afficher dans « Les évènements de l'année » (page photos)
        </label>
      </div>
      <input type="hidden" name="Photos_Drive" value="${escapeAttr(item.Photos_Drive || "")}">
    `;
  } else if (table === "Actualites") {
    fieldsHtml = `
      <div class="form-group"><label>Titre *</label><input name="Titre" class="form-control" value="${escapeHtml(item.Titre || "")}" required></div>
      <div class="form-group"><label>Catégorie</label><input name="Categorie" class="form-control" value="${escapeHtml(item.Categorie || "Vie scolaire")}"></div>
      <div class="form-group"><label>Contenu *</label><textarea name="Contenu" class="form-control" rows="3" required>${escapeHtml(item.Contenu || "")}</textarea></div>
    `;
  } else if (table === "Prevention") {
    const existingThemes = getExistingPreventionThemes();
    const curTheme = item.Theme || existingThemes[0] || "";
    const themeOpts = existingThemes.map(th => `<option value="${escapeAttr(th)}" ${curTheme === th ? "selected" : ""}>${escapeHtml(th)}</option>`).join("");
    fieldsHtml = `
      <div class="form-group"><label>Titre de la fiche *</label><input name="Titre_Fiche" class="form-control" value="${escapeHtml(item.Titre_Fiche || "")}" required></div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Thème *</label>
          <select name="Theme" class="form-control" onchange="const ni=document.getElementById('admin-prev-new-theme'); if(ni){const isNew=this.value==='__NEW__'; ni.classList.toggle('hidden',!isNew); ni.required=isNew;}">
            ${themeOpts}
            <option value="__NEW__" ${(!existingThemes.length || (curTheme && !existingThemes.includes(curTheme))) ? "selected" : ""}>➕ Créer un nouveau thème…</option>
          </select>
          <input type="text" id="admin-prev-new-theme" name="Theme_Nouveau" class="form-control ${(existingThemes.length && (!curTheme || existingThemes.includes(curTheme))) ? "hidden" : ""}" style="margin-top:6px;" value="${(!existingThemes.includes(curTheme)) ? escapeHtml(curTheme) : ""}" placeholder="Nom du nouveau thème">
        </div>
        <div class="form-group"><label>Niveau</label><select name="Niveau" class="form-control">
          <option value="Tous niveaux" ${(!item.Niveau || item.Niveau === "Tous niveaux") ? "selected" : ""}>Tous niveaux</option>
          <option value="Maternelle" ${item.Niveau === "Maternelle" ? "selected" : ""}>Maternelle</option>
          <option value="Elementaire" ${item.Niveau === "Elementaire" ? "selected" : ""}>Élémentaire</option>
        </select></div>
      </div>
      <div class="form-group"><label>Contenu *</label><textarea name="Contenu_Adulte_Enfant" class="form-control" rows="4" required>${escapeHtml(item.Contenu_Adulte_Enfant || "")}</textarea></div>
      <div class="form-group"><label>Ressource / Lien</label><input name="Ressource_Livre_Lien" class="form-control" value="${escapeHtml(item.Ressource_Livre_Lien || "")}"></div>
      <div class="form-group"><label>Images Drive (URLs séparées par des virgules)</label><input name="Images_Drive" class="form-control" value="${escapeHtml(item.Images_Drive || "")}"></div>
      <div class="form-group"><label>Pièces jointes (liens PDF / Drive séparés par des virgules)</label><input name="Pieces_Jointes" class="form-control" value="${escapeHtml(item.Pieces_Jointes || "")}"></div>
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
      <div class="form-row-2">
        <div class="form-group"><label>Téléphone</label><input name="Telephone" class="form-control" value="${escapeHtml(item.Telephone || "")}"></div>
        <div class="form-group"><label>Email de l'établissement</label><input type="email" name="Email" class="form-control" value="${escapeHtml(item.Email || "")}"></div>
      </div>
      <div class="form-group"><label>Horaires</label><input name="Horaires" class="form-control" value="${escapeHtml(item.Horaires || "")}"></div>
      <div class="form-group"><label>Infos utiles</label><textarea name="Infos_Utiles" class="form-control" rows="2">${escapeHtml(item.Infos_Utiles || "")}</textarea></div>
      <div class="form-group"><label>Contacts institutionnels (optionnel)</label><input name="Contacts_Institutionnels" class="form-control" value="${escapeHtml(item.Contacts_Institutionnels || "")}"></div>
    `;
  } else if (table === "RPE") {
    fieldsHtml = `
      <div class="form-group"><label>Prénom & Nom *</label><input name="Prenom_Nom" class="form-control" value="${escapeHtml(item.Prenom_Nom || "")}" required></div>
      <div class="form-group"><label>Rôle *</label><input name="Role" class="form-control" value="${escapeHtml(item.Role || "Parent élu")}" required></div>
      <div class="form-row-2">
        <div class="form-group"><label>École</label><input name="Ecole_Rattachement" class="form-control" value="${escapeHtml(item.Ecole_Rattachement || "Maternelle & Élémentaire")}"></div>
        <div class="form-group"><label>Email interne (masqué côté parents)</label><input type="email" name="Contact_Email" class="form-control" value="${escapeHtml(item.Contact_Email || "")}"></div>
      </div>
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
  slot.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function adminSaveItem(e, table, id) {
  e.preventDefault();
  if (!adminSession) return;
  if (SUPER_ADMIN_ONLY_TABS.includes(table) && !isSuperAdminSession()) {
    alert("🔒 Cette action est réservée aux SuperAdmin.");
    return;
  }
  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn && submitBtn.disabled) return;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Enregistrement...";
  }

  const item = Object.fromEntries(new FormData(e.target).entries());
  if (table === "Prevention") {
    if (item.Theme === "__NEW__") {
      item.Theme = String(item.Theme_Nouveau || "").trim();
    }
    delete item.Theme_Nouveau;
    if (!item.Theme) {
      alert("⚠️ Merci de saisir un nom de thème.");
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "💾 Enregistrer";
      }
      return;
    }
  }
  if (table === "Agenda") {
    item.Evenement_Annee = e.target.querySelector('input[name="Evenement_Annee"]')?.checked ? "Oui" : "Non";
    if (!item.Date_Fin || item.Date_Fin < item.Date) {
      item.Date_Fin = item.Date;
    }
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
      renderAdminStats();
      if (json.publicData) applyPublicPayload(json.publicData);
      renderAdminTab(table);
    } else {
      alert("❌ " + json.message);
    }
  } catch (err) {
    alert("❌ Erreur de connexion lors de l'enregistrement.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "💾 Enregistrer";
    }
  }
}

async function adminDeleteItem(table, id) {
  if (!adminSession) return;
  if (SUPER_ADMIN_ONLY_TABS.includes(table) && !isSuperAdminSession()) {
    alert("🔒 Cette suppression est réservée aux SuperAdmin.");
    return;
  }
  const key = table === "Boite_Questions" ? "questions" : table.toLowerCase();
  const list = (adminDashboardData && Array.isArray(adminDashboardData[key])) ? adminDashboardData[key] : [];
  const item = list.find(x => String(x.ID) === String(id));
  const label = item ? (item.Titre || item.Titre_Fiche || item.Question || item.Etablissement || item.Prenom_Nom || ("ID " + id)) : ("ID " + id);
  const ok = await confirmDeleteAction(`${table} : ${label}`);
  if (!ok) return;
  if (!API_URL) {
    syncLocalDemoAfterChange(table, "delete", id, null);
    renderAdminTab(currentAdminTab);
    renderAll();
    return;
  }
  try {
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
      renderAdminStats();
      if (json.publicData) applyPublicPayload(json.publicData);
      renderAdminTab(currentAdminTab);
    } else {
      alert("❌ " + (json.message || "Impossible de supprimer cet élément."));
    }
  } catch (err) {
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

async function submitAdminAnswer(e, id) {
  e.preventDefault();
  if (!adminSession) return;
  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn && submitBtn.disabled) return;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Enregistrement...";
  }
  const fd = new FormData(e.target);
  const reponse = fd.get("reponse");
  const publierFAQ = fd.get("publierFAQ") === "on";
  const categorieFAQ = fd.get("categorieFAQ") || "Vie scolaire";
  try {
    if (!API_URL) {
      alert("✅ Réponse enregistrée (mode démo local).");
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "answerQuestion",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        id,
        reponse,
        publierFAQ,
        categorieFAQ
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      renderAdminStats();
      if (json.publicData) applyPublicPayload(json.publicData);
      renderAdminTab("questions");
    } else {
      alert("❌ " + (json.message || "Impossible d'enregistrer la réponse."));
    }
  } catch (err) {
    alert("❌ Erreur de connexion lors de l'enregistrement de la réponse.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "💾 Enregistrer la réponse";
    }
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


// ================= 8. THÈMES SAISONNIERS & FESTIFS (AUTOMATIQUES + ADMIN RPE) =================
const THEME_STORAGE_KEY = "aipe_theme_config_v1";

const DEFAULT_THEME_CONFIG = {
  mode: "auto",             // "auto" | "manual" | "off"
  forcedTheme: "classique",
  enableHolidays: true,
  enableSeasons: true,
  fxLevel: "complet",       // "complet" | "discret" | "couleurs"
  disabledThemes: [],
  customDates: {}
};

const SEASONAL_THEMES_CATALOG = [
  // ---- 7 Fêtes (prioritaires sur les saisons) ----
  {
    id: "rentree",
    group: "fete",
    name: "Rentrée scolaire",
    emoji: "🎒",
    defaultStart: "08-25",
    defaultEnd: "09-10",
    themeColor: "#007E91",
    swatches: ["#008FA3", "#F5C242", "#E85A71"],
    greeting: () => "🎒 Bonne rentrée scolaire à la Taffarette !",
    periodLabel: "25 août → 10 sept."
  },
  {
    id: "halloween",
    group: "fete",
    name: "Halloween",
    emoji: "🎃",
    defaultStart: "10-20",
    defaultEnd: "11-02",
    themeColor: "#D96B16",
    swatches: ["#F28C28", "#5C356E", "#F5C242"],
    greeting: () => "🎃 Joyeux Halloween aux familles de la Taffarette !",
    periodLabel: "20 oct. → 2 nov."
  },
  {
    id: "noel",
    group: "fete",
    name: "Noël",
    emoji: "🎄",
    defaultStart: "12-01",
    defaultEnd: "12-26",
    themeColor: "#0C5F54",
    swatches: ["#0F7B6C", "#E85A71", "#F5C242"],
    greeting: () => "🎄 Joyeuses fêtes de fin d'année à la Taffarette !",
    periodLabel: "1er déc. → 26 déc."
  },
  {
    id: "nouvelan",
    group: "fete",
    name: "Jour de l'An",
    emoji: "🎆",
    defaultStart: "12-27",
    defaultEnd: "01-15",
    themeColor: "#162E54",
    swatches: ["#1B5E8A", "#F5C242", "#E85A71"],
    greeting: (d) => {
      const yr = d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear();
      return `🎆 Bonne et heureuse année ${yr} à toutes les familles !`;
    },
    periodLabel: "27 déc. → 15 janv."
  },
  {
    id: "carnaval",
    group: "fete",
    name: "Carnaval / Mardi Gras",
    emoji: "🎭",
    dynamic: "carnaval",
    themeColor: "#E85A71",
    swatches: ["#E85A71", "#F28C28", "#F5C242", "#7CB832", "#008FA3"],
    greeting: () => "🎭 Vive le Carnaval à Ferrières-en-Brie !",
    periodLabel: "Semaine de Mardi Gras (auto)"
  },
  {
    id: "poissondavril",
    group: "fete",
    name: "Poisson d'Avril",
    emoji: "🐟",
    defaultStart: "04-01",
    defaultEnd: "04-01",
    themeColor: "#0092B3",
    swatches: ["#00A5C4", "#F28C28", "#F5C242"],
    greeting: () => "🐟 Poisson d'avril ! Ouvre l'œil sur l'application…",
    periodLabel: "1er avril"
  },
  {
    id: "paques",
    group: "fete",
    name: "Pâques",
    emoji: "🐰",
    dynamic: "paques",
    themeColor: "#5E9C22",
    swatches: ["#7CB832", "#F5C242", "#E85A71"],
    greeting: () => "🐰 Joyeuses Pâques aux petits et grands !",
    periodLabel: "Semaine de Pâques (auto)"
  },
  // ---- 4 Saisons officielles ----
  {
    id: "printemps",
    group: "saison",
    name: "Printemps",
    emoji: "🌸",
    defaultStart: "03-20",
    defaultEnd: "06-20",
    themeColor: "#5D9C26",
    swatches: ["#7CB832", "#E85A71", "#008FA3"],
    greeting: () => "🌸 Bon printemps à la Taffarette !",
    periodLabel: "20 mars → 20 juin"
  },
  {
    id: "ete",
    group: "saison",
    name: "Été",
    emoji: "☀️",
    defaultStart: "06-21",
    defaultEnd: "09-22",
    themeColor: "#0094A8",
    swatches: ["#008FA3", "#F5C242", "#F28C28"],
    greeting: () => "☀️ Bel été et bonnes vacances aux familles !",
    periodLabel: "21 juin → 22 sept."
  },
  {
    id: "automne",
    group: "saison",
    name: "Automne",
    emoji: "🍂",
    defaultStart: "09-23",
    defaultEnd: "12-20",
    themeColor: "#C96A1B",
    swatches: ["#F28C28", "#C96A1B", "#7CB832"],
    greeting: () => "🍂 Bel automne à Ferrières-en-Brie !",
    periodLabel: "23 sept. → 20 déc."
  },
  {
    id: "hiver",
    group: "saison",
    name: "Hiver",
    emoji: "❄️",
    defaultStart: "12-21",
    defaultEnd: "03-19",
    themeColor: "#0B7FA0",
    swatches: ["#0B7FA0", "#008FA3", "#B9DBEC"],
    greeting: () => "❄️ Bel hiver à toutes les familles !",
    periodLabel: "21 déc. → 19 mars"
  },
  // ---- Classique AIPE ----
  {
    id: "classique",
    group: "neutre",
    name: "Classique AIPE",
    emoji: "🔵",
    themeColor: "#008FA3",
    swatches: ["#008FA3", "#E85A71", "#F28C28", "#7CB832", "#F5C242"],
    greeting: () => "",
    periodLabel: "Charte originale"
  }
];

const APRIL_FISH_JOKES = [
  "🐟 Poisson d'avril ! Aujourd'hui à la cantine : frites au chocolat ? (On plaisante !)",
  "🐠 Bloub bloub ! Tu as trouvé le poisson caché de l'AIPE !",
  "🐡 Poisson d'avril ! Pas de devoirs ce soir… enfin, demande quand même à la maîtresse ou au maître 😉",
  "🐟 Bravo petit détective ! Un poisson tout sourire rien que pour toi !"
];

let themeConfig = JSON.parse(JSON.stringify(DEFAULT_THEME_CONFIG));
let previewThemeId = null;
let aprilFishClickCount = 0;

// Calcul officiel du Dimanche de Pâques (algorithme de Meeus/Jones/Butcher)
function computeEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0);
}

function addDays(dateObj, days) {
  const copy = new Date(dateObj.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

function toMonthDay(dateObj) {
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${m}-${d}`;
}

function formatMonthDayFr(mmdd) {
  if (!mmdd || !/^\d{2}-\d{2}$/.test(mmdd)) return "";
  const [m, d] = mmdd.split("-");
  const months = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  return `${Number(d)} ${months[Number(m) - 1] || m}`;
}

function getThemeWindowForYear(themeMeta, year, configObj) {
  const custom = (configObj && configObj.customDates && configObj.customDates[themeMeta.id]) || null;
  if (custom && /^\d{2}-\d{2}$/.test(custom.start) && /^\d{2}-\d{2}$/.test(custom.end)) {
    return { start: custom.start, end: custom.end, isCustom: true };
  }
  if (themeMeta.dynamic === "paques") {
    const easter = computeEasterDate(year);
    return {
      start: toMonthDay(addDays(easter, -7)),
      end: toMonthDay(addDays(easter, 1)),
      isCustom: false
    };
  }
  if (themeMeta.dynamic === "carnaval") {
    const easter = computeEasterDate(year);
    const mardiGras = addDays(easter, -47);
    return {
      start: toMonthDay(addDays(mardiGras, -5)),
      end: toMonthDay(addDays(mardiGras, 1)),
      isCustom: false
    };
  }
  return {
    start: themeMeta.defaultStart || "",
    end: themeMeta.defaultEnd || "",
    isCustom: false
  };
}

function isMonthDayInRange(mmdd, startMmdd, endMmdd) {
  if (!mmdd || !startMmdd || !endMmdd) return false;
  if (startMmdd <= endMmdd) {
    return mmdd >= startMmdd && mmdd <= endMmdd;
  }
  // Période à cheval sur deux années (ex : 12-27 -> 01-15 ou 12-21 -> 03-19)
  return mmdd >= startMmdd || mmdd <= endMmdd;
}

function sanitizeThemeConfig(raw) {
  const base = JSON.parse(JSON.stringify(DEFAULT_THEME_CONFIG));
  if (!raw || typeof raw !== "object") return base;
  if (["auto", "manual", "off"].includes(raw.mode)) base.mode = raw.mode;
  if (SEASONAL_THEMES_CATALOG.some(t => t.id === raw.forcedTheme)) base.forcedTheme = raw.forcedTheme;
  if (typeof raw.enableHolidays === "boolean") base.enableHolidays = raw.enableHolidays;
  if (typeof raw.enableSeasons === "boolean") base.enableSeasons = raw.enableSeasons;
  if (["complet", "discret", "couleurs"].includes(raw.fxLevel)) base.fxLevel = raw.fxLevel;
  if (Array.isArray(raw.disabledThemes)) {
    base.disabledThemes = raw.disabledThemes.filter(id => SEASONAL_THEMES_CATALOG.some(t => t.id === id));
  }
  if (raw.customDates && typeof raw.customDates === "object") {
    Object.keys(raw.customDates).forEach(k => {
      const entry = raw.customDates[k];
      if (entry && /^\d{2}-\d{2}$/.test(entry.start) && /^\d{2}-\d{2}$/.test(entry.end)) {
        base.customDates[k] = { start: entry.start, end: entry.end };
      }
    });
  }
  return base;
}

function resolveThemeForDate(dateObj, configObj) {
  const cfg = configObj || themeConfig;
  if (cfg.mode === "off") return "classique";
  if (cfg.mode === "manual") return cfg.forcedTheme || "classique";

  const year = dateObj.getFullYear();
  const mmdd = toMonthDay(dateObj);
  const disabled = new Set(cfg.disabledThemes || []);

  if (cfg.enableHolidays) {
    const holidays = SEASONAL_THEMES_CATALOG.filter(t => t.group === "fete" && !disabled.has(t.id));
    for (let i = 0; i < holidays.length; i++) {
      const win = getThemeWindowForYear(holidays[i], year, cfg);
      if (isMonthDayInRange(mmdd, win.start, win.end)) {
        return holidays[i].id;
      }
    }
  }

  if (cfg.enableSeasons) {
    const seasons = SEASONAL_THEMES_CATALOG.filter(t => t.group === "saison" && !disabled.has(t.id));
    for (let i = 0; i < seasons.length; i++) {
      const win = getThemeWindowForYear(seasons[i], year, cfg);
      if (isMonthDayInRange(mmdd, win.start, win.end)) {
        return seasons[i].id;
      }
    }
  }

  return "classique";
}

function buildFishSvg(color, accent, scale = 1) {
  const w = Math.round(38 * scale);
  const h = Math.round(22 * scale);
  return `<svg width="${w}" height="${h}" viewBox="0 0 38 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 11C10 6 16 2.5 23 2.5C29 2.5 34.5 6.8 36 11C34.5 15.2 29 19.5 23 19.5C16 19.5 10 16 10 11Z" fill="${color}"/><path d="M11 11L2 4.5V17.5L11 11Z" fill="${accent}"/><path d="M19 6.5C21 8.5 21 13.5 19 15.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.8" stroke-linecap="round"/><circle cx="28.5" cy="9" r="2" fill="#FFFFFF"/><circle cx="29.2" cy="9" r="0.9" fill="#1E2D35"/></svg>`;
}

function buildButterflySvg(c1, c2) {
  return `<svg width="26" height="22" viewBox="0 0 26 22" fill="none"><ellipse cx="8" cy="8" rx="6.5" ry="5" transform="rotate(-18 8 8)" fill="${c1}"/><ellipse cx="18" cy="8" rx="6.5" ry="5" transform="rotate(18 18 8)" fill="${c1}"/><ellipse cx="9" cy="14.5" rx="4.2" ry="3.4" fill="${c2}"/><ellipse cx="17" cy="14.5" rx="4.2" ry="3.4" fill="${c2}"/><rect x="12" y="6" width="2" height="11" rx="1" fill="#3C4B52"/></svg>`;
}

function buildBalloonSvg(color) {
  return `<svg width="28" height="44" viewBox="0 0 28 44" fill="none"><ellipse cx="14" cy="14" rx="11" ry="13" fill="${color}"/><ellipse cx="10.5" cy="10" rx="2.5" ry="4" fill="rgba(255,255,255,0.45)"/><path d="M14 27L11.5 30H16.5L14 27Z" fill="${color}"/><path d="M14 30Q18 36 13 43" stroke="#7A8D96" stroke-width="1.4" fill="none"/></svg>`;
}

function buildFireworkSvg(c1, c2) {
  return `<svg width="58" height="58" viewBox="0 0 58 58" fill="none"><g stroke="${c1}" stroke-width="2.2" stroke-linecap="round"><line x1="29" y1="6" x2="29" y2="18"/><line x1="29" y1="40" x2="29" y2="52"/><line x1="6" y1="29" x2="18" y2="29"/><line x1="40" y1="29" x2="52" y2="29"/><line x1="12" y1="12" x2="21" y2="21"/><line x1="37" y1="37" x2="46" y2="46"/><line x1="46" y1="12" x2="37" y2="21"/><line x1="21" y1="37" x2="12" y2="46"/></g><circle cx="29" cy="29" r="4" fill="${c2}"/><circle cx="29" cy="4" r="2" fill="${c2}"/><circle cx="54" cy="29" r="2" fill="${c2}"/><circle cx="29" cy="54" r="2" fill="${c2}"/><circle cx="4" cy="29" r="2" fill="${c2}"/></svg>`;
}

function buildThemeGarlandHtml(themeId) {
  if (themeId === "noel") {
    const bulbs = Array.from({ length: 18 }, () => `<span class="garland-bulb"></span>`).join("");
    return `<div class="garland-lights-row">${bulbs}</div>`;
  }
  if (themeId === "carnaval") {
    const flags = Array.from({ length: 20 }, () => `<span class="garland-flag"></span>`).join("");
    return `<div class="garland-flags-row">${flags}</div>`;
  }
  if (themeId === "poissondavril" || themeId === "ete") {
    const stroke = themeId === "ete" ? "rgba(255,245,195,0.88)" : "rgba(186,245,255,0.92)";
    return `<svg class="garland-ribbon-svg" viewBox="0 0 1200 18" preserveAspectRatio="none"><path d="M0 4 Q 30 16 60 4 T 120 4 T 180 4 T 240 4 T 300 4 T 360 4 T 420 4 T 480 4 T 540 4 T 600 4 T 660 4 T 720 4 T 780 4 T 840 4 T 900 4 T 960 4 T 1020 4 T 1080 4 T 1140 4 T 1200 4" fill="none" stroke="${stroke}" stroke-width="3.2"/></svg>`;
  }
  if (themeId === "hiver") {
    return `<svg class="garland-ribbon-svg" viewBox="0 0 1200 18" preserveAspectRatio="none"><path d="M0 0 L20 12 L40 0 L65 15 L90 0 L115 10 L140 0 L170 16 L200 0 L230 11 L260 0 L290 15 L320 0 L355 12 L390 0 L425 16 L460 0 L495 10 L530 0 L565 15 L600 0 L635 12 L670 0 L705 16 L740 0 L775 11 L810 0 L845 15 L880 0 L915 12 L950 0 L985 16 L1020 0 L1055 11 L1090 0 L1130 15 L1165 0 L1200 12 L1200 0 Z" fill="rgba(225,246,255,0.88)"/></svg>`;
  }
  if (themeId === "nouvelan") {
    const stars = Array.from({ length: 14 }, (_, idx) => `<span style="color:#F5C242; font-size:${idx % 2 ? 10 : 13}px; opacity:0.95;">✦</span>`).join("");
    return `<div class="garland-flags-row" style="align-items:center;">${stars}</div>`;
  }
  if (themeId === "paques") {
    const dots = ["#F5C242", "#E85A71", "#7CB832", "#00A5C4", "#F28C28"];
    const eggs = Array.from({ length: 16 }, (_, idx) => `<span style="display:inline-block; width:8px; height:11px; border-radius:50% 50% 45% 45%; background:${dots[idx % dots.length]}; margin-top:2px; box-shadow:0 1px 3px rgba(0,0,0,0.18);"></span>`).join("");
    return `<div class="garland-flags-row">${eggs}</div>`;
  }
  if (themeId === "halloween") {
    const icons = Array.from({ length: 12 }, (_, idx) => `<span style="font-size:11px; opacity:0.92;">${idx % 2 === 0 ? "🎃" : "✦"}</span>`).join("");
    return `<div class="garland-flags-row" style="align-items:center;">${icons}</div>`;
  }
  if (themeId === "printemps") {
    const flowers = Array.from({ length: 12 }, (_, idx) => `<span style="font-size:11px;">${idx % 2 === 0 ? "🌸" : "🌼"}</span>`).join("");
    return `<div class="garland-flags-row" style="align-items:center;">${flowers}</div>`;
  }
  if (themeId === "automne") {
    const leaves = Array.from({ length: 12 }, (_, idx) => `<span style="font-size:11px;">${idx % 2 === 0 ? "🍂" : "🍁"}</span>`).join("");
    return `<div class="garland-flags-row" style="align-items:center;">${leaves}</div>`;
  }
  if (themeId === "rentree") {
    const items = ["✏️", "⭐", "📐", "⭐", "🖍️", "⭐", "📚", "⭐", "✏️", "⭐"];
    return `<div class="garland-flags-row" style="align-items:center;">${items.map(i => `<span style="font-size:11px;">${i}</span>`).join("")}</div>`;
  }
  return "";
}

function buildThemeSideSceneHtml(themeId) {
  if (themeId === "noel") {
    const treeSvg = `<svg class="anim-sway-gentle" width="96" height="122" viewBox="0 0 96 122" fill="none"><polygon points="48,10 18,52 78,52" fill="#0F7B6C"/><polygon points="48,34 12,80 84,80" fill="#0C665A"/><polygon points="48,58 6,106 90,106" fill="#0A544A"/><rect x="41" y="106" width="14" height="14" rx="2" fill="#7D4E2D"/><circle cx="48" cy="10" r="6" fill="#F5C242"/><circle cx="38" cy="46" r="4" fill="#E85A71"/><circle cx="58" cy="50" r="4" fill="#F5C242"/><circle cx="32" cy="74" r="4.5" fill="#3CD6EC"/><circle cx="62" cy="72" r="4" fill="#E85A71"/><circle cx="46" cy="94" r="4.5" fill="#F5C242"/><circle cx="24" cy="98" r="4" fill="#F28C28"/><circle cx="70" cy="96" r="4" fill="#7CB832"/></svg>`;
    const ornament = `<svg class="anim-bob-gentle" width="44" height="62" viewBox="0 0 44 62" fill="none"><line x1="22" y1="0" x2="22" y2="18" stroke="#C59B27" stroke-width="2"/><rect x="17" y="16" width="10" height="5" rx="2" fill="#F5C242"/><circle cx="22" cy="39" r="18" fill="#E85A71"/><path d="M7 39Q22 48 37 39" stroke="#F5C242" stroke-width="3" fill="none"/><circle cx="15" cy="31" r="3" fill="rgba(255,255,255,0.45)"/></svg>`;
    return `<div class="side-prop pos-tl">${ornament}</div><div class="side-prop pos-tr">${ornament}</div><div class="side-prop pos-bl">${treeSvg}</div><div class="side-prop pos-br">${treeSvg}</div>`;
  }
  if (themeId === "poissondavril") {
    const seaweed = `<svg class="anim-sway-gentle" width="84" height="128" viewBox="0 0 84 128" fill="none"><path d="M22 128 Q10 92 24 64 Q36 38 18 12" stroke="#53A96B" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M46 128 Q60 96 44 70 Q32 46 50 22" stroke="#0092B3" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M66 128 Q56 102 68 80 Q76 62 64 42" stroke="#7CB832" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="28" cy="24" r="4" fill="#8EE3F5"/><circle cx="56" cy="36" r="5" fill="#8EE3F5"/></svg>`;
    const jellyfish = `<svg class="anim-bob-gentle" width="56" height="72" viewBox="0 0 56 72" fill="none"><path d="M8 30C8 15 17 6 28 6C39 6 48 15 48 30H8Z" fill="rgba(232,90,113,0.45)"/><circle cx="21" cy="21" r="2.2" fill="#fff"/><circle cx="35" cy="21" r="2.2" fill="#fff"/><path d="M16 32 Q13 48 18 64 M28 32 Q31 50 26 68 M40 32 Q43 48 38 64" stroke="rgba(232,90,113,0.5)" stroke-width="2.5" stroke-linecap="round"/></svg>`;
    return `<div class="side-prop pos-tl">${jellyfish}</div><div class="side-prop pos-tr">${jellyfish}</div><div class="side-prop pos-bl">${seaweed}</div><div class="side-prop pos-br">${seaweed}</div>`;
  }
  if (themeId === "halloween") {
    const pumpkin = `<svg class="anim-bob-gentle" width="86" height="80" viewBox="0 0 86 80" fill="none"><rect x="39" y="6" width="8" height="14" rx="3" fill="#5E9C22"/><ellipse cx="26" cy="48" rx="20" ry="25" fill="#E37718"/><ellipse cx="60" cy="48" rx="20" ry="25" fill="#E37718"/><ellipse cx="43" cy="48" rx="22" ry="27" fill="#F28C28"/><circle cx="33" cy="42" r="4.5" fill="#3D214A"/><circle cx="53" cy="42" r="4.5" fill="#3D214A"/><circle cx="34.5" cy="40.5" r="1.5" fill="#FFF"/><circle cx="54.5" cy="40.5" r="1.5" fill="#FFF"/><path d="M31 55 Q43 66 55 55" stroke="#3D214A" stroke-width="3.2" stroke-linecap="round" fill="none"/></svg>`;
    const moon = `<svg class="anim-bob-gentle" width="66" height="66" viewBox="0 0 66 66" fill="none"><path d="M40 10C26 12 16 24 18 38C20 50 32 58 45 55C34 52 28 42 30 30C31 21 35 15 40 10Z" fill="#F5C242"/><circle cx="48" cy="20" r="2.5" fill="#F5C242"/><circle cx="54" cy="34" r="2" fill="#F28C28"/></svg>`;
    return `<div class="side-prop pos-tr">${moon}</div><div class="side-prop pos-bl">${pumpkin}</div><div class="side-prop pos-br">${pumpkin}</div>`;
  }
  if (themeId === "nouvelan") {
    return `<div class="side-prop pos-tl">${buildFireworkSvg("#F5C242", "#E85A71")}</div><div class="side-prop pos-tr">${buildFireworkSvg("#00A5C4", "#F5C242")}</div><div class="side-prop pos-bl">${buildFireworkSvg("#E85A71", "#F5C242")}</div><div class="side-prop pos-br">${buildFireworkSvg("#F5C242", "#008FA3")}</div>`;
  }
  if (themeId === "carnaval") {
    const bunchL = `<div class="anim-bob-gentle" style="display:flex;gap:4px;">${buildBalloonSvg("#E85A71")}${buildBalloonSvg("#F5C242")}</div>`;
    const bunchR = `<div class="anim-bob-gentle" style="display:flex;gap:4px;">${buildBalloonSvg("#00A5C4")}${buildBalloonSvg("#7CB832")}</div>`;
    const mask = `<svg width="78" height="40" viewBox="0 0 78 40" fill="none"><path d="M6 16C12 6 28 6 39 14C50 6 66 6 72 16C74 28 60 36 46 30L39 26L32 30C18 36 4 28 6 16Z" fill="#E85A71"/><ellipse cx="24" cy="20" rx="8" ry="5" fill="#FFF"/><ellipse cx="54" cy="20" rx="8" ry="5" fill="#FFF"/><circle cx="39" cy="14" r="3" fill="#F5C242"/></svg>`;
    return `<div class="side-prop pos-tl">${bunchL}</div><div class="side-prop pos-tr">${bunchR}</div><div class="side-prop pos-bl">${mask}</div><div class="side-prop pos-br">${bunchL}</div>`;
  }
  if (themeId === "paques") {
    const bunny = `<svg class="anim-bob-gentle" width="76" height="96" viewBox="0 0 76 96" fill="none"><ellipse cx="26" cy="24" rx="8" ry="20" transform="rotate(-10 26 24)" fill="#FFF" stroke="#CBE3B4" stroke-width="2"/><ellipse cx="26" cy="25" rx="4" ry="13" transform="rotate(-10 26 25)" fill="#F9C5D1"/><ellipse cx="50" cy="24" rx="8" ry="20" transform="rotate(10 50 24)" fill="#FFF" stroke="#CBE3B4" stroke-width="2"/><ellipse cx="50" cy="25" rx="4" ry="13" transform="rotate(10 50 25)" fill="#F9C5D1"/><circle cx="38" cy="56" r="22" fill="#FFF" stroke="#CBE3B4" stroke-width="2"/><circle cx="30" cy="52" r="2.8" fill="#1E2D35"/><circle cx="46" cy="52" r="2.8" fill="#1E2D35"/><ellipse cx="38" cy="58" rx="3.5" ry="2.5" fill="#E85A71"/><path d="M33 63 Q38 68 43 63" stroke="#5C707A" stroke-width="2" stroke-linecap="round" fill="none"/><ellipse cx="16" cy="82" rx="10" ry="13" fill="#F5C242"/><ellipse cx="60" cy="82" rx="10" ry="13" fill="#7CB832"/></svg>`;
    const eggs = `<svg width="78" height="60" viewBox="0 0 78 60" fill="none"><ellipse cx="22" cy="36" rx="14" ry="19" fill="#E85A71"/><path d="M9 36H35" stroke="#F5C242" stroke-width="4"/><ellipse cx="54" cy="38" rx="14" ry="18" fill="#00A5C4"/><circle cx="49" cy="34" r="3" fill="#FFF"/><circle cx="59" cy="40" r="3" fill="#F5C242"/></svg>`;
    return `<div class="side-prop pos-bl">${bunny}</div><div class="side-prop pos-br">${eggs}</div>`;
  }
  if (themeId === "rentree") {
    const pencil = `<svg class="anim-bob-gentle" width="66" height="66" viewBox="0 0 66 66" fill="none"><g transform="rotate(-35 33 33)"><rect x="24" y="10" width="16" height="36" rx="3" fill="#F5C242"/><rect x="24" y="8" width="16" height="8" rx="3" fill="#E85A71"/><polygon points="24,46 40,46 32,60" fill="#F4D3A1"/><polygon points="29,54 35,54 32,60" fill="#1E2D35"/></g></svg>`;
    const stars = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><polygon points="32,6 38,22 56,24 42,36 46,54 32,45 18,54 22,36 8,24 26,22" fill="rgba(0,143,163,0.35)"/></svg>`;
    return `<div class="side-prop pos-tl">${stars}</div><div class="side-prop pos-bl">${pencil}</div><div class="side-prop pos-br">${pencil}</div>`;
  }
  if (themeId === "printemps") {
    const flowerCluster = `<svg class="anim-sway-gentle" width="84" height="86" viewBox="0 0 84 86" fill="none"><path d="M26 86 Q28 54 22 34" stroke="#7CB832" stroke-width="4" stroke-linecap="round"/><path d="M58 86 Q54 60 60 40" stroke="#5D9C26" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="24" r="7" fill="#F8A8B8"/><circle cx="14" cy="32" r="7" fill="#F8A8B8"/><circle cx="30" cy="32" r="7" fill="#F8A8B8"/><circle cx="22" cy="38" r="7" fill="#F8A8B8"/><circle cx="22" cy="31" r="5" fill="#F5C242"/><circle cx="60" cy="30" r="6" fill="#FFF" stroke="#F5C242" stroke-width="2"/><circle cx="53" cy="37" r="6" fill="#FFF" stroke="#F5C242" stroke-width="2"/><circle cx="67" cy="37" r="6" fill="#FFF" stroke="#F5C242" stroke-width="2"/><circle cx="60" cy="36" r="5" fill="#F5C242"/></svg>`;
    return `<div class="side-prop pos-bl">${flowerCluster}</div><div class="side-prop pos-br">${flowerCluster}</div>`;
  }
  if (themeId === "ete") {
    const sun = `<svg class="anim-spin-slow" width="84" height="84" viewBox="0 0 84 84" fill="none"><circle cx="42" cy="42" r="20" fill="#F5C242"/><g stroke="#F28C28" stroke-width="4" stroke-linecap="round"><line x1="42" y1="6" x2="42" y2="16"/><line x1="42" y1="68" x2="42" y2="78"/><line x1="6" y1="42" x2="16" y2="42"/><line x1="68" y1="42" x2="78" y2="42"/><line x1="16" y1="16" x2="23" y2="23"/><line x1="61" y1="61" x2="68" y2="68"/><line x1="68" y1="16" x2="61" y2="23"/><line x1="23" y1="61" x2="16" y2="68"/></g></svg>`;
    const starfish = `<svg width="68" height="68" viewBox="0 0 68 68" fill="none"><polygon points="34,6 41,24 60,26 45,38 50,58 34,47 18,58 23,38 8,26 27,24" fill="#F28C28"/><circle cx="34" cy="34" r="4" fill="#FFF3CC"/></svg>`;
    return `<div class="side-prop pos-tr">${sun}</div><div class="side-prop pos-bl">${starfish}</div><div class="side-prop pos-br">${starfish}</div>`;
  }
  if (themeId === "automne") {
    const mushroom = `<svg class="anim-sway-gentle" width="84" height="80" viewBox="0 0 84 80" fill="none"><rect x="34" y="42" width="16" height="32" rx="6" fill="#F5E6D3"/><path d="M12 46C12 24 26 12 42 12C58 12 72 24 72 46H12Z" fill="#D96B16"/><circle cx="30" cy="30" r="4.5" fill="#FFF3E0"/><circle cx="50" cy="26" r="3.5" fill="#FFF3E0"/><circle cx="56" cy="38" r="4" fill="#FFF3E0"/></svg>`;
    return `<div class="side-prop pos-bl">${mushroom}</div><div class="side-prop pos-br">${mushroom}</div>`;
  }
  if (themeId === "hiver") {
    const snowman = `<svg class="anim-bob-gentle" width="80" height="104" viewBox="0 0 80 104" fill="none"><circle cx="40" cy="76" r="24" fill="#FFFFFF" stroke="#B9DBEC" stroke-width="2"/><circle cx="40" cy="40" r="16" fill="#FFFFFF" stroke="#B9DBEC" stroke-width="2"/><rect x="26" y="18" width="28" height="6" rx="2" fill="#0C5675"/><rect x="31" y="6" width="18" height="13" rx="2" fill="#0C5675"/><rect x="25" y="51" width="30" height="6" rx="3" fill="#E85A71"/><circle cx="34" cy="37" r="2.2" fill="#1E2D35"/><circle cx="46" cy="37" r="2.2" fill="#1E2D35"/><polygon points="40,41 52,44 40,46" fill="#F28C28"/><circle cx="40" cy="68" r="2.5" fill="#0C5675"/><circle cx="40" cy="79" r="2.5" fill="#0C5675"/></svg>`;
    return `<div class="side-prop pos-bl">${snowman}</div><div class="side-prop pos-br">${snowman}</div>`;
  }
  return "";
}

function buildThemeBottomSceneHtml(themeId) {
  if (themeId === "noel" || themeId === "hiver") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 26 Q150 4 320 24 T680 18 T1020 26 T1200 16 L1200 44 Z" fill="rgba(216,239,248,0.78)"/><path d="M0 44 L0 34 Q240 16 480 32 T960 28 T1200 32 L1200 44 Z" fill="rgba(255,255,255,0.9)"/></svg>`;
  }
  if (themeId === "poissondavril" || themeId === "ete") {
    const c1 = themeId === "ete" ? "rgba(0,159,181,0.22)" : "rgba(0,165,196,0.26)";
    const c2 = themeId === "ete" ? "rgba(245,194,66,0.24)" : "rgba(0,143,163,0.18)";
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 22 Q120 6 240 22 T480 22 T720 22 T960 22 T1200 22 L1200 44 Z" fill="${c1}"/><path d="M0 44 L0 30 Q150 14 300 30 T600 30 T900 30 T1200 30 L1200 44 Z" fill="${c2}"/></svg>`;
  }
  if (themeId === "paques" || themeId === "printemps") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 26 Q200 8 420 24 T840 20 T1200 26 L1200 44 Z" fill="rgba(124,184,50,0.22)"/><circle cx="180" cy="30" r="5" fill="#F5C242"/><circle cx="420" cy="32" r="5" fill="#E85A71"/><circle cx="760" cy="28" r="5" fill="#00A5C4"/><circle cx="990" cy="32" r="5" fill="#F28C28"/></svg>`;
  }
  if (themeId === "automne" || themeId === "halloween") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 28 Q220 10 460 26 T920 22 T1200 28 L1200 44 Z" fill="rgba(242,140,40,0.22)"/><path d="M0 44 L0 34 Q300 20 620 34 T1200 32 L1200 44 Z" fill="rgba(201,106,27,0.16)"/></svg>`;
  }
  if (themeId === "carnaval") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 28 Q150 12 300 28 T600 28 T900 28 T1200 28 L1200 44 Z" fill="rgba(245,194,66,0.24)"/><circle cx="140" cy="32" r="5" fill="#E85A71"/><circle cx="380" cy="28" r="5" fill="#008FA3"/><circle cx="640" cy="33" r="5" fill="#7CB832"/><circle cx="880" cy="28" r="5" fill="#F28C28"/><circle cx="1060" cy="32" r="5" fill="#E85A71"/></svg>`;
  }
  if (themeId === "nouvelan") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 30 Q300 12 600 28 T1200 24 L1200 44 Z" fill="rgba(27,94,138,0.18)"/><circle cx="240" cy="28" r="4" fill="#F5C242"/><circle cx="580" cy="30" r="4" fill="#E85A71"/><circle cx="940" cy="26" r="4" fill="#F5C242"/></svg>`;
  }
  if (themeId === "rentree") {
    return `<svg class="bottom-scene-svg" viewBox="0 0 1200 44" preserveAspectRatio="none"><path d="M0 44 L0 30 Q300 18 600 30 T1200 28 L1200 44 Z" fill="rgba(0,143,163,0.16)"/></svg>`;
  }
  return "";
}

function buildThemeHeroDecorHtml(themeId) {
  const icons = {
    noel: `<span class="hero-top-art" style="font-size:1.5rem;">🎄✨</span><span class="hero-corner-art" style="font-size:3.2rem;">🎁</span>`,
    poissondavril: `<span class="hero-corner-art" style="font-size:3rem;">🐠🫧</span>`,
    halloween: `<span class="hero-top-art" style="font-size:1.45rem;">🌙✨</span><span class="hero-corner-art" style="font-size:3.1rem;">🎃</span>`,
    nouvelan: `<span class="hero-top-art" style="font-size:1.45rem;">🎆✨</span><span class="hero-corner-art" style="font-size:3rem;">🥂</span>`,
    carnaval: `<span class="hero-top-art" style="font-size:1.45rem;">🎭🎊</span><span class="hero-corner-art" style="font-size:3rem;">🎈</span>`,
    paques: `<span class="hero-top-art" style="font-size:1.45rem;">🐰🌷</span><span class="hero-corner-art" style="font-size:3rem;">🥚</span>`,
    rentree: `<span class="hero-top-art" style="font-size:1.45rem;">🎒✏️</span><span class="hero-corner-art" style="font-size:3rem;">📚</span>`,
    printemps: `<span class="hero-top-art" style="font-size:1.45rem;">🌸🦋</span><span class="hero-corner-art" style="font-size:3rem;">🌷</span>`,
    ete: `<span class="hero-top-art" style="font-size:1.5rem;">☀️🌊</span><span class="hero-corner-art" style="font-size:3rem;">🏖️</span>`,
    automne: `<span class="hero-top-art" style="font-size:1.45rem;">🍁🌰</span><span class="hero-corner-art" style="font-size:3rem;">🍂</span>`,
    hiver: `<span class="hero-top-art" style="font-size:1.45rem;">❄️☃️</span><span class="hero-corner-art" style="font-size:3rem;">🧣</span>`
  };
  return icons[themeId] || "";
}

function buildThemeBgFxHtml(themeId) {
  const configs = {
    noel: [
      { cls: "fx-sway", txt: "❄", left: "4%", dur: "10s", delay: "0s", size: "17px", op: "0.62", color: "#6EBBC9" },
      { cls: "fx-fall", txt: "✦", left: "14%", dur: "12s", delay: "1.5s", size: "15px", op: "0.58", color: "#F5C242" },
      { cls: "fx-sway", txt: "❄", left: "24%", dur: "9.5s", delay: "3.2s", size: "21px", op: "0.52", color: "#66B6C7" },
      { cls: "fx-fall", txt: "★", left: "36%", dur: "13s", delay: "0.8s", size: "14px", op: "0.52", color: "#E85A71" },
      { cls: "fx-sway", txt: "❄", left: "49%", dur: "11s", delay: "2.4s", size: "16px", op: "0.58", color: "#6EBBC9" },
      { cls: "fx-fall", txt: "✦", left: "62%", dur: "10.5s", delay: "4s", size: "15px", op: "0.58", color: "#F5C242" },
      { cls: "fx-sway", txt: "❄", left: "75%", dur: "12s", delay: "1.1s", size: "20px", op: "0.52", color: "#66B6C7" },
      { cls: "fx-fall", txt: "★", left: "86%", dur: "11.5s", delay: "2.8s", size: "14px", op: "0.52", color: "#E85A71" },
      { cls: "fx-sway", txt: "❄", left: "94%", dur: "9.8s", delay: "0.4s", size: "17px", op: "0.6", color: "#6EBBC9" }
    ],
    poissondavril: [
      { cls: "fx-swim", html: buildFishSvg("#00A5C4", "#006580", 1.15), top: "14%", dur: "13s", delay: "0s", op: "0.68" },
      { cls: "fx-swim-rev", html: buildFishSvg("#F28C28", "#E85A71", 1.0), top: "28%", dur: "16s", delay: "2s", op: "0.62" },
      { cls: "fx-swim", html: buildFishSvg("#7CB832", "#008FA3", 0.9), top: "44%", dur: "14.5s", delay: "4.5s", op: "0.6" },
      { cls: "fx-swim-rev", html: buildFishSvg("#E85A71", "#F5C242", 1.1), top: "62%", dur: "17s", delay: "1s", op: "0.6" },
      { cls: "fx-swim", html: buildFishSvg("#F5C242", "#F28C28", 0.85), top: "78%", dur: "15s", delay: "6s", op: "0.58" },
      { cls: "fx-rise", txt: "○", left: "9%", dur: "8s", delay: "0.4s", size: "16px", op: "0.55", color: "#00A5C4" },
      { cls: "fx-rise", txt: "○", left: "24%", dur: "10s", delay: "2.2s", size: "12px", op: "0.5", color: "#008FA3" },
      { cls: "fx-rise", txt: "○", left: "52%", dur: "9.5s", delay: "3.5s", size: "17px", op: "0.48", color: "#00A5C4" },
      { cls: "fx-rise", txt: "○", left: "78%", dur: "8.5s", delay: "1.2s", size: "14px", op: "0.52", color: "#008FA3" },
      { cls: "fx-rise", txt: "○", left: "92%", dur: "10.5s", delay: "2.8s", size: "15px", op: "0.5", color: "#00A5C4" }
    ],
    halloween: [
      { cls: "fx-flutter", txt: "🦇", top: "18%", dur: "13s", delay: "0s", size: "17px", op: "0.52" },
      { cls: "fx-flutter", txt: "🦇", top: "46%", dur: "16s", delay: "4.5s", size: "15px", op: "0.45" },
      { cls: "fx-sway", txt: "🎃", left: "8%", dur: "12s", delay: "0.5s", size: "18px", op: "0.52" },
      { cls: "fx-fall", txt: "🍂", left: "24%", dur: "10.5s", delay: "2s", size: "16px", op: "0.56" },
      { cls: "fx-twinkle", txt: "✦", left: "14%", top: "24%", dur: "3s", delay: "0.4s", size: "16px", op: "0.62", color: "#F28C28" },
      { cls: "fx-sway", txt: "🍁", left: "66%", dur: "11.5s", delay: "3s", size: "17px", op: "0.52" },
      { cls: "fx-twinkle", txt: "★", left: "86%", top: "36%", dur: "3.5s", delay: "1.2s", size: "15px", op: "0.58", color: "#5C356E" },
      { cls: "fx-sway", txt: "🎃", left: "91%", dur: "13s", delay: "1.5s", size: "17px", op: "0.5" }
    ],
    nouvelan: [
      { cls: "fx-burst", html: buildFireworkSvg("#F5C242", "#E85A71"), left: "6%", top: "20%", dur: "4.2s", delay: "0s", op: "0.68" },
      { cls: "fx-burst", html: buildFireworkSvg("#00A5C4", "#F5C242"), left: "84%", top: "26%", dur: "4.8s", delay: "1.6s", op: "0.68" },
      { cls: "fx-burst", html: buildFireworkSvg("#E85A71", "#F5C242"), left: "8%", top: "62%", dur: "5s", delay: "2.8s", op: "0.6" },
      { cls: "fx-fall", txt: "●", left: "18%", dur: "9.5s", delay: "0.5s", size: "10px", op: "0.6", color: "#F5C242" },
      { cls: "fx-twinkle", txt: "✦", left: "34%", top: "22%", dur: "2.8s", delay: "0.7s", size: "16px", op: "0.68", color: "#F5C242" },
      { cls: "fx-fall", txt: "◆", left: "58%", dur: "11s", delay: "2s", size: "11px", op: "0.55", color: "#00A5C4" },
      { cls: "fx-twinkle", txt: "★", left: "74%", top: "54%", dur: "3.2s", delay: "1.2s", size: "15px", op: "0.62", color: "#E85A71" },
      { cls: "fx-fall", txt: "●", left: "91%", dur: "10s", delay: "0.2s", size: "10px", op: "0.58", color: "#F5C242" }
    ],
    carnaval: [
      { cls: "fx-balloon", html: buildBalloonSvg("#E85A71"), left: "5%", dur: "14s", delay: "0s", op: "0.7" },
      { cls: "fx-balloon", html: buildBalloonSvg("#F5C242"), left: "89%", dur: "15.5s", delay: "3s", op: "0.7" },
      { cls: "fx-balloon", html: buildBalloonSvg("#00A5C4"), left: "11%", dur: "16.5s", delay: "7s", op: "0.65" },
      { cls: "fx-balloon", html: buildBalloonSvg("#7CB832"), left: "84%", dur: "13.5s", delay: "5s", op: "0.65" },
      { cls: "fx-sway", txt: "●", left: "18%", dur: "8.5s", delay: "0.4s", size: "12px", op: "0.65", color: "#E85A71" },
      { cls: "fx-fall", txt: "◆", left: "34%", dur: "10s", delay: "1.6s", size: "12px", op: "0.62", color: "#F5C242" },
      { cls: "fx-sway", txt: "▲", left: "54%", dur: "9s", delay: "2.8s", size: "11px", op: "0.62", color: "#7CB832" },
      { cls: "fx-fall", txt: "●", left: "72%", dur: "10.5s", delay: "0.9s", size: "12px", op: "0.65", color: "#008FA3" },
      { cls: "fx-sway", txt: "★", left: "93%", dur: "9.5s", delay: "2s", size: "13px", op: "0.62", color: "#F28C28" }
    ],
    paques: [
      { cls: "fx-flutter", html: buildButterflySvg("#F5C242", "#F28C28"), top: "20%", dur: "14s", delay: "0s", op: "0.72" },
      { cls: "fx-flutter", html: buildButterflySvg("#E85A71", "#F8A8B8"), top: "54%", dur: "16.5s", delay: "4s", op: "0.68" },
      { cls: "fx-sway", txt: "🥚", left: "8%", dur: "12s", delay: "0.5s", size: "17px", op: "0.55" },
      { cls: "fx-sway", txt: "🌼", left: "26%", dur: "11s", delay: "2.2s", size: "16px", op: "0.56" },
      { cls: "fx-fall", txt: "🌸", left: "48%", dur: "13s", delay: "1s", size: "15px", op: "0.52" },
      { cls: "fx-sway", txt: "🥚", left: "74%", dur: "12.5s", delay: "3.2s", size: "17px", op: "0.54" },
      { cls: "fx-sway", txt: "🌷", left: "90%", dur: "11.5s", delay: "1.6s", size: "16px", op: "0.56" }
    ],
    rentree: [
      { cls: "fx-flutter", txt: "✈️", top: "22%", dur: "14s", delay: "0s", size: "17px", op: "0.55" },
      { cls: "fx-twinkle", txt: "★", left: "8%", top: "24%", dur: "3.2s", delay: "0s", size: "16px", op: "0.58", color: "#F5C242" },
      { cls: "fx-sway", txt: "✏️", left: "18%", dur: "13s", delay: "1s", size: "16px", op: "0.5" },
      { cls: "fx-twinkle", txt: "✦", left: "86%", top: "30%", dur: "3.5s", delay: "1.2s", size: "16px", op: "0.56", color: "#008FA3" },
      { cls: "fx-sway", txt: "⭐", left: "76%", dur: "12s", delay: "2.6s", size: "15px", op: "0.52" },
      { cls: "fx-sway", txt: "🖍️", left: "92%", dur: "14s", delay: "0.6s", size: "15px", op: "0.48" }
    ],
    printemps: [
      { cls: "fx-flutter", html: buildButterflySvg("#E85A71", "#F5C242"), top: "22%", dur: "14s", delay: "0s", op: "0.7" },
      { cls: "fx-flutter", html: buildButterflySvg("#7CB832", "#00A5C4"), top: "56%", dur: "17s", delay: "5s", op: "0.65" },
      { cls: "fx-sway", txt: "🌸", left: "7%", dur: "11s", delay: "0s", size: "16px", op: "0.58" },
      { cls: "fx-sway", txt: "🌼", left: "24%", dur: "13s", delay: "2.2s", size: "15px", op: "0.55" },
      { cls: "fx-sway", txt: "🌸", left: "48%", dur: "12s", delay: "1s", size: "16px", op: "0.56" },
      { cls: "fx-sway", txt: "🌿", left: "74%", dur: "14s", delay: "3.2s", size: "15px", op: "0.5" },
      { cls: "fx-sway", txt: "🌸", left: "91%", dur: "11.5s", delay: "1.8s", size: "16px", op: "0.56" }
    ],
    ete: [
      { cls: "fx-twinkle", txt: "☀", left: "8%", top: "18%", dur: "3.6s", delay: "0s", size: "20px", op: "0.55", color: "#F5C242" },
      { cls: "fx-rise", txt: "✦", left: "20%", dur: "10.5s", delay: "1s", size: "14px", op: "0.52", color: "#00A5C4" },
      { cls: "fx-swim", html: buildFishSvg("#00A5C4", "#F5C242", 0.85), top: "74%", dur: "18s", delay: "2s", op: "0.45" },
      { cls: "fx-twinkle", txt: "✦", left: "78%", top: "30%", dur: "3.2s", delay: "0.8s", size: "16px", op: "0.56", color: "#F28C28" },
      { cls: "fx-rise", txt: "○", left: "88%", dur: "9.5s", delay: "2.4s", size: "15px", op: "0.48", color: "#008FA3" },
      { cls: "fx-twinkle", txt: "★", left: "14%", top: "62%", dur: "3.8s", delay: "1.6s", size: "14px", op: "0.5", color: "#F5C242" }
    ],
    automne: [
      { cls: "fx-sway", txt: "🍂", left: "6%", dur: "11s", delay: "0s", size: "18px", op: "0.6" },
      { cls: "fx-sway", txt: "🍁", left: "20%", dur: "13s", delay: "1.8s", size: "18px", op: "0.58" },
      { cls: "fx-sway", txt: "🍂", left: "38%", dur: "12s", delay: "3.4s", size: "16px", op: "0.55" },
      { cls: "fx-sway", txt: "🍁", left: "56%", dur: "13.5s", delay: "0.8s", size: "17px", op: "0.56" },
      { cls: "fx-sway", txt: "🍂", left: "74%", dur: "11.5s", delay: "2.4s", size: "18px", op: "0.58" },
      { cls: "fx-sway", txt: "🍁", left: "90%", dur: "12.5s", delay: "1.2s", size: "17px", op: "0.58" }
    ],
    hiver: [
      { cls: "fx-sway", txt: "❄", left: "6%", dur: "10.5s", delay: "0s", size: "17px", op: "0.6", color: "#6EBBC9" },
      { cls: "fx-fall", txt: "❅", left: "20%", dur: "13s", delay: "1.8s", size: "15px", op: "0.54", color: "#8ECDE0" },
      { cls: "fx-sway", txt: "❄", left: "38%", dur: "11.5s", delay: "3.2s", size: "20px", op: "0.52", color: "#6EBBC9" },
      { cls: "fx-fall", txt: "❅", left: "58%", dur: "14s", delay: "0.8s", size: "15px", op: "0.54", color: "#8ECDE0" },
      { cls: "fx-sway", txt: "❄", left: "76%", dur: "11s", delay: "2.2s", size: "18px", op: "0.58", color: "#6EBBC9" },
      { cls: "fx-fall", txt: "❄", left: "92%", dur: "12.5s", delay: "1.2s", size: "16px", op: "0.56", color: "#7CC2D9" }
    ]
  };

  const list = configs[themeId] || [];
  return list.map(item => {
    const styles = [
      item.left ? `left:${item.left}` : "",
      item.top ? `--top:${item.top}` : "",
      `--dur:${item.dur || "12s"}`,
      `--delay:${item.delay || "0s"}`,
      `--op:${item.op || "0.5"}`,
      item.size ? `font-size:${item.size}` : "",
      item.color ? `color:${item.color}` : ""
    ].filter(Boolean).join(";");
    return `<span class="fx-item ${item.cls}" style="${styles}">${item.html || item.txt}</span>`;
  }).join("");
}

function applyCurrentTheme() {
  const now = new Date();
  const isPreview = Boolean(adminSession && previewThemeId);
  const activeId = isPreview ? previewThemeId : resolveThemeForDate(now, themeConfig);
  const meta = SEASONAL_THEMES_CATALOG.find(t => t.id === activeId) || SEASONAL_THEMES_CATALOG[SEASONAL_THEMES_CATALOG.length - 1];
  const fxLevel = themeConfig.fxLevel || "complet";

  document.body.dataset.theme = meta.id;
  document.body.dataset.fx = fxLevel;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor && meta.themeColor) {
    metaThemeColor.setAttribute("content", meta.themeColor);
  }

  const garlandEl = document.getElementById("theme-header-garland");
  if (garlandEl) {
    garlandEl.innerHTML = fxLevel === "couleurs" ? "" : buildThemeGarlandHtml(meta.id);
  }

  const sideSceneEl = document.getElementById("theme-side-scene");
  if (sideSceneEl) {
    sideSceneEl.innerHTML = fxLevel === "couleurs" ? "" : buildThemeSideSceneHtml(meta.id);
  }

  const bottomSceneEl = document.getElementById("theme-bottom-scene");
  if (bottomSceneEl) {
    bottomSceneEl.innerHTML = fxLevel === "couleurs" ? "" : buildThemeBottomSceneHtml(meta.id);
  }

  const heroDecorEl = document.getElementById("theme-hero-decor");
  if (heroDecorEl) {
    heroDecorEl.innerHTML = fxLevel === "couleurs" ? "" : buildThemeHeroDecorHtml(meta.id);
  }

  const bgFxEl = document.getElementById("theme-bg-fx");
  if (bgFxEl) {
    bgFxEl.innerHTML = fxLevel === "complet" ? buildThemeBgFxHtml(meta.id) : "";
  }

  const pillEl = document.getElementById("theme-hero-pill");
  if (pillEl) {
    const greeting = typeof meta.greeting === "function" ? meta.greeting(now) : "";
    if (greeting && meta.id !== "classique") {
      pillEl.textContent = greeting;
      pillEl.classList.remove("hidden");
    } else {
      pillEl.textContent = "";
      pillEl.classList.add("hidden");
    }
  }

  const fishEl = document.getElementById("theme-april-fish");
  if (fishEl) {
    fishEl.classList.toggle("hidden", !(meta.id === "poissondavril" && fxLevel !== "couleurs"));
  }

  const previewBar = document.getElementById("admin-theme-preview-bar");
  if (previewBar) {
    if (isPreview) {
      previewBar.innerHTML = `
        <span>👁️ Aperçu RPE actif : ${escapeHtml(meta.emoji + " " + meta.name)}</span>
        <button type="button" onclick="stopThemePreview()">Quitter l'aperçu</button>
      `;
      previewBar.classList.remove("hidden");
    } else {
      previewBar.innerHTML = "";
      previewBar.classList.add("hidden");
    }
  }
}

function triggerAprilFishJoke() {
  const fishEl = document.getElementById("theme-april-fish");
  if (fishEl) {
    fishEl.classList.remove("wiggle");
    void fishEl.offsetWidth;
    fishEl.classList.add("wiggle");
  }
  const existing = document.getElementById("april-fish-toast");
  if (existing) existing.remove();
  const msg = APRIL_FISH_JOKES[aprilFishClickCount % APRIL_FISH_JOKES.length];
  aprilFishClickCount++;
  const toast = document.createElement("div");
  toast.id = "april-fish-toast";
  toast.className = "april-fish-toast";
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 3600);
}

function initSeasonalThemes() {
  try {
    const cached = localStorage.getItem(THEME_STORAGE_KEY);
    if (cached) {
      themeConfig = sanitizeThemeConfig(JSON.parse(cached));
    }
  } catch (e) {
    themeConfig = JSON.parse(JSON.stringify(DEFAULT_THEME_CONFIG));
  }
  applyCurrentTheme();
}

function applyRemoteThemeConfig(rawStr) {
  if (!rawStr) return;
  try {
    const parsed = typeof rawStr === "string" ? JSON.parse(rawStr) : rawStr;
    themeConfig = sanitizeThemeConfig(parsed);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(themeConfig));
    } catch (storageErr) {
      // Ignore storage quota errors
    }
    applyCurrentTheme();
  } catch (e) {
    console.warn("Configuration thème distante ignorée (JSON invalide).");
  }
}

// ---- Interface d'administration RPE : onglet 🎨 Thèmes ----
function previewAdminTheme(themeId) {
  if (!adminSession) return;
  previewThemeId = themeId;
  applyCurrentTheme();
  if (currentAdminTab === "themes") {
    const box = document.getElementById("admin-tab-content");
    if (box) renderAdminThemesTab(box);
  }
}

function stopThemePreview() {
  previewThemeId = null;
  applyCurrentTheme();
  if (adminSession && currentAdminTab === "themes") {
    const box = document.getElementById("admin-tab-content");
    if (box) renderAdminThemesTab(box);
  }
}

function updateThemeConfigField(field, value) {
  if (!adminSession) return;
  themeConfig[field] = value;
  applyCurrentTheme();
  const box = document.getElementById("admin-tab-content");
  if (box && currentAdminTab === "themes") renderAdminThemesTab(box);
}

function toggleThemeEnabled(themeId, isEnabled) {
  if (!adminSession) return;
  const set = new Set(themeConfig.disabledThemes || []);
  if (isEnabled) set.delete(themeId);
  else set.add(themeId);
  themeConfig.disabledThemes = Array.from(set);
  applyCurrentTheme();
  const box = document.getElementById("admin-tab-content");
  if (box && currentAdminTab === "themes") renderAdminThemesTab(box);
}

function updateThemeCustomDate(themeId, bound, mmdd) {
  if (!adminSession) return;
  const clean = String(mmdd || "").trim();
  if (!/^\d{2}-\d{2}$/.test(clean)) return;
  const meta = SEASONAL_THEMES_CATALOG.find(t => t.id === themeId);
  if (!meta) return;
  const curWin = getThemeWindowForYear(meta, new Date().getFullYear(), themeConfig);
  themeConfig.customDates = themeConfig.customDates || {};
  themeConfig.customDates[themeId] = {
    start: bound === "start" ? clean : curWin.start,
    end: bound === "end" ? clean : curWin.end
  };
  applyCurrentTheme();
}

function resetThemeCustomDates() {
  if (!adminSession) return;
  themeConfig.customDates = {};
  themeConfig.disabledThemes = [];
  themeConfig.mode = "auto";
  themeConfig.enableHolidays = true;
  themeConfig.enableSeasons = true;
  themeConfig.fxLevel = "complet";
  previewThemeId = null;
  applyCurrentTheme();
  const box = document.getElementById("admin-tab-content");
  if (box) renderAdminThemesTab(box);
}

async function saveThemeConfigToServer() {
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("btn-save-theme-config");
  const fb = document.getElementById("theme-save-feedback");
  if (btn && btn.disabled) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement...";
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(themeConfig));
  } catch (e) {}

  try {
    if (!API_URL) {
      if (fb) fb.textContent = "✅ Réglages enregistrés en local (mode démo).";
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveThemeConfig",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        config: themeConfig
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      if (fb) fb.textContent = "✅ Thèmes enregistrés et publiés pour toutes les familles !";
    } else {
      if (fb) fb.textContent = "⚠️ Enregistré en local. Pensez à redéployer Code.gs sur Apps Script pour publier à toutes les familles (" + (json.message || "") + ").";
    }
  } catch (err) {
    if (fb) fb.textContent = "⚠️ Erreur réseau : réglages conservés en local.";
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "💾 Enregistrer pour toutes les familles";
    }
  }
}

function renderAdminThemesTab(box) {
  if (!isSuperAdminSession()) return;
  const now = new Date();
  const year = now.getFullYear();
  const autoId = resolveThemeForDate(now, themeConfig);
  const autoMeta = SEASONAL_THEMES_CATALOG.find(t => t.id === autoId) || SEASONAL_THEMES_CATALOG[SEASONAL_THEMES_CATALOG.length - 1];
  const disabledSet = new Set(themeConfig.disabledThemes || []);

  const renderThemeCard = (t) => {
    const win = getThemeWindowForYear(t, year, themeConfig);
    const isEnabled = !disabledSet.has(t.id);
    const isActiveNow = autoId === t.id;
    const isPreviewed = previewThemeId === t.id;
    const dateBadge = win.start && win.end
      ? `${formatMonthDayFr(win.start)} → ${formatMonthDayFr(win.end)}${t.dynamic && !win.isCustom ? " (auto " + year + ")" : ""}`
      : t.periodLabel;

    return `
      <div class="theme-admin-card ${isActiveNow ? "is-active-now" : ""} ${!isEnabled && t.group !== "neutre" ? "is-disabled" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <strong style="font-size:0.92rem; color:var(--text);">${t.emoji} ${escapeHtml(t.name)}</strong>
          <div class="theme-swatch-row">
            ${t.swatches.map(c => `<span class="theme-swatch-dot" style="background:${c};"></span>`).join("")}
          </div>
        </div>
        <div style="font-size:0.78rem; color:var(--text-muted);">
          📅 ${escapeHtml(dateBadge)} ${isActiveNow ? '<span class="badge badge-both" style="margin-left:4px;">Actif</span>' : ""}
        </div>
        ${t.group !== "neutre" ? `
          <div class="theme-date-row">
            <label>Début (MM-JJ)
              <input type="text" value="${escapeAttr(win.start)}" placeholder="MM-JJ" pattern="\\d{2}-\\d{2}" onchange="updateThemeCustomDate('${t.id}', 'start', this.value)">
            </label>
            <label>Fin (MM-JJ)
              <input type="text" value="${escapeAttr(win.end)}" placeholder="MM-JJ" pattern="\\d{2}-\\d{2}" onchange="updateThemeCustomDate('${t.id}', 'end', this.value)">
            </label>
          </div>
        ` : ""}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:2px;">
          ${t.group !== "neutre" ? `
            <label style="font-size:0.8rem; display:flex; align-items:center; gap:5px; cursor:pointer;">
              <input type="checkbox" ${isEnabled ? "checked" : ""} onchange="toggleThemeEnabled('${t.id}', this.checked)"> Activé
            </label>
          ` : `<span style="font-size:0.78rem; color:var(--text-muted);">Thème par défaut</span>`}
          <button type="button" class="btn-edit" onclick="previewAdminTheme('${t.id}')">
            ${isPreviewed ? "✅ En aperçu" : "👁️ Aperçu"}
          </button>
        </div>
      </div>
    `;
  };

  const holidays = SEASONAL_THEMES_CATALOG.filter(t => t.group === "fete");
  const seasons = SEASONAL_THEMES_CATALOG.filter(t => t.group === "saison");
  const neutral = SEASONAL_THEMES_CATALOG.filter(t => t.group === "neutre");

  box.innerHTML = `
    <div class="card" style="border:2px solid var(--primary);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <h3 style="color:var(--primary-dark); margin:0;">🎨 Thèmes saisonniers & festifs</h3>
        <span class="badge badge-both">Actif aujourd'hui : ${autoMeta.emoji} ${escapeHtml(autoMeta.name)}</span>
      </div>
      <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:12px;">
        Les 7 fêtes et les 4 saisons s'activent automatiquement selon les dates officielles (Pâques et Mardi Gras sont calculés chaque année). Les fêtes sont prioritaires sur les saisons.
      </p>

      <div class="form-row-2">
        <div class="form-group">
          <label>Mode d'activation</label>
          <select class="form-control" onchange="updateThemeConfigField('mode', this.value)">
            <option value="auto" ${themeConfig.mode === "auto" ? "selected" : ""}>✨ Automatique (dates officielles)</option>
            <option value="manual" ${themeConfig.mode === "manual" ? "selected" : ""}>📌 Forcer un thème précis</option>
            <option value="off" ${themeConfig.mode === "off" ? "selected" : ""}>🔵 Désactivé (Classique AIPE)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Intensité des décorations</label>
          <select class="form-control" onchange="updateThemeConfigField('fxLevel', this.value)">
            <option value="complet" ${themeConfig.fxLevel === "complet" ? "selected" : ""}>✨ Complet (couleurs + guirlandes + animations)</option>
            <option value="discret" ${themeConfig.fxLevel === "discret" ? "selected" : ""}>🎀 Discret (couleurs + guirlandes fixes)</option>
            <option value="couleurs" ${themeConfig.fxLevel === "couleurs" ? "selected" : ""}>🎨 Couleurs seules</option>
          </select>
        </div>
      </div>

      ${themeConfig.mode === "manual" ? `
        <div class="form-group">
          <label>Thème forcé pour toutes les familles</label>
          <select class="form-control" onchange="updateThemeConfigField('forcedTheme', this.value)">
            ${SEASONAL_THEMES_CATALOG.map(t => `<option value="${t.id}" ${themeConfig.forcedTheme === t.id ? "selected" : ""}>${t.emoji} ${escapeHtml(t.name)}</option>`).join("")}
          </select>
        </div>
      ` : ""}

      <div style="display:flex; flex-wrap:wrap; gap:14px; margin:8px 0 12px; font-size:0.85rem;">
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
          <input type="checkbox" ${themeConfig.enableHolidays ? "checked" : ""} onchange="updateThemeConfigField('enableHolidays', this.checked)">
          Activer les 7 fêtes
        </label>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
          <input type="checkbox" ${themeConfig.enableSeasons ? "checked" : ""} onchange="updateThemeConfigField('enableSeasons', this.checked)">
          Activer les 4 saisons
        </label>
      </div>

      <div class="admin-actions">
        <button type="button" id="btn-save-theme-config" class="btn-primary" onclick="saveThemeConfigToServer()">💾 Enregistrer pour toutes les familles</button>
        ${previewThemeId ? `<button type="button" class="btn-edit" onclick="stopThemePreview()">❌ Quitter l'aperçu</button>` : ""}
        <button type="button" class="chip" onclick="resetThemeCustomDates()">↺ Réinitialiser par défaut</button>
      </div>
      <p id="theme-save-feedback" style="margin-top:8px; font-size:0.83rem; font-weight:700; color:var(--primary-dark);"></p>
    </div>

    <h4 class="section-title" style="margin-top:14px;">🎉 Les 7 thèmes Fêtes (prioritaires)</h4>
    <div class="theme-admin-grid">${holidays.map(renderThemeCard).join("")}</div>

    <h4 class="section-title" style="margin-top:16px;">🌍 Les 4 saisons officielles & Classique</h4>
    <div class="theme-admin-grid">${seasons.concat(neutral).map(renderThemeCard).join("")}</div>
  `;
}

// =========================================================================
// ===================== NOUVEAUTÉS V15 : INFO FLASH, PWA, WHATSAPP, DOCS & CR, SONDAGES, ÉQUIPE RPE =====================
// =========================================================================

const PWA_BANNER_DISMISSED_KEY = "aipe_pwa_banner_dismissed_v1";
const POLL_VOTES_STORAGE_KEY = "aipe_voted_sondages_v1";

function getCurrentSchoolYear(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  return m >= 9 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}

const DEFAULT_V15_DOCUMENT = {
  ID: "LOCAL-CE1-ELEM-2026",
  Titre: "Procès-verbal — 1er Conseil d'école Élémentaire (3 novembre 2026)",
  Ecole: "Élémentaire",
  Categorie: "Compte rendu CE",
  Annee_Scolaire: "2026-2027",
  Date_Doc: "2026-11-03",
  Resume: [
    "👥 Effectifs : 270 élèves (moyenne 24,5/classe), 12 enseignants, 4 AESH (10 élèves accompagnés). Élections : 6 sièges AIPE / 5 sièges AAPE.",
    "📜 Règlement intérieur : approuvé à l'unanimité (+ charte laïcité et protection de la communauté éducative sur Beneylu School).",
    "🛡️ Sécurité & PPMS : exercice intrusion du 13 oct. réussi ; 3 points d'amélioration transmis en mairie (signal sonore, passes portes, réseau).",
    "🏊 Piscine : CM2 (22 fév. → 12 mars), CE2 A/B et CE1-CE2 (7 → 25 mai). Spectacles de fin d'année : mardis 8 et 15 juin.",
    "📊 Livrets LSU : 1er semestre le 29 janvier, 2nd semestre le 25 juin. Coopérative : 6 832,37 €.",
    "🔨 Travaux & Périscolaire : stores posés sur 3 classes, réaménagement de la cour en étude avec le CME, prochains CE les 23 février et 22 juin à 18h15."
  ].join("\n"),
  Fichier_Url: "./assets/docs/CR-1er-Conseil-Ecole-Elementaire-2026-11-03.pdf",
  Statut: "Actif",
  Auteur_RPE: "AIPE"
};

const DEFAULT_V15_POLL = {
  ID: "LOCAL-CANTINE-1",
  Titre: "🍽️ Préparation de la prochaine commission cantine : comment votre enfant apprécie-t-il les repas de la cantine ?",
  Ecole: "Maternelle & Élémentaire",
  Date_Cloture: "",
  Options_JSON: JSON.stringify([
    "😋 Très satisfait(e) — repas variés et appréciés",
    "🙂 Plutôt bien, quelques plats moins aimés",
    "😕 Moyen — quantités ou goûts à revoir",
    "🚫 Ne mange pas à la cantine"
  ]),
  Votes_JSON: JSON.stringify([0, 0, 0, 0]),
  Autoriser_Remarque: "Oui",
  Remarques_JSON: JSON.stringify([]),
  Statut: "Ouvert",
  Date_Creation: "2026-12-12",
  Auteur_RPE: "AIPE"
};

// -------------------- 1. INFO FLASH SUR L'ACCUEIL --------------------
function parseFlashInfo(raw) {
  if (!raw) return { active: false, type: "info", text: "", expire: "" };
  if (typeof raw === "object") return raw;
  try {
    const parsed = JSON.parse(raw);
    return {
      active: Boolean(parsed.active),
      type: parsed.type || "info",
      text: parsed.text || "",
      expire: parsed.expire || "",
      updatedBy: parsed.updatedBy || "",
      updatedAt: parsed.updatedAt || ""
    };
  } catch (e) {
    return { active: false, type: "info", text: "", expire: "" };
  }
}

function isFlashExpired(flash) {
  if (!flash || !flash.expire) return false;
  const todayIso = getLocalTodayIso();
  return String(flash.expire).slice(0, 10) < todayIso;
}

function renderFlashInfo() {
  const box = document.getElementById("flash-info-container");
  if (!box) return;
  const flash = parseFlashInfo(appData.flashInfo);
  const expired = isFlashExpired(flash);
  const visible = flash.active && flash.text && !expired;

  if (!visible) {
    if (isSuperAdminSession()) {
      box.innerHTML = `
        <div style="display:flex; justify-content:flex-end; margin-bottom:10px;">
          <button type="button" class="btn-edit" onclick="toggleFlashInfoEditor(true)">⚡ Publier une Info flash</button>
        </div>
      `;
    } else {
      box.innerHTML = "";
    }
    return;
  }

  const safeType = ["info", "event", "alerte"].includes(flash.type) ? flash.type : "info";
  const badgeLabel = safeType === "alerte" ? "🚨 ALERTE" : (safeType === "event" ? "⚡ À LA UNE" : "ℹ️ INFO FLASH");
  const expText = flash.expire ? `· Jusqu'au ${formatIsoFr(flash.expire)}` : "";

  box.innerHTML = `
    <div class="flash-banner type-${safeType}">
      <div style="flex:1; min-width:0;">
        <div class="flash-meta">
          <span>${badgeLabel}</span>
          ${expText ? `<span style="opacity:0.8;">${escapeHtml(expText)}</span>` : ""}
        </div>
        <div class="flash-text">${escapeHtml(flash.text)}</div>
      </div>
      ${isSuperAdminSession() ? `<button type="button" class="btn-edit" onclick="toggleFlashInfoEditor(true)" style="flex-shrink:0;">✏️ Éditer</button>` : ""}
    </div>
  `;
}

function toggleFlashInfoEditor(forceShow) {
  const editor = document.getElementById("flash-info-editor");
  if (!editor) return;
  const show = forceShow !== undefined ? forceShow : editor.classList.contains("hidden");
  if (show && !isSuperAdminSession()) return;
  editor.classList.toggle("hidden", !show);
  if (show) {
    const flash = parseFlashInfo(appData.flashInfo);
    document.getElementById("flash-type-input").value = ["info", "event", "alerte"].includes(flash.type) ? flash.type : "event";
    document.getElementById("flash-text-input").value = flash.text || "";
    document.getElementById("flash-expire-input").value = flash.expire || "";
    editor.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

async function submitFlashInfo(e) {
  e.preventDefault();
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("flash-submit-btn");
  if (btn && btn.disabled) return;

  const config = {
    active: true,
    type: document.getElementById("flash-type-input").value,
    text: document.getElementById("flash-text-input").value.trim(),
    expire: document.getElementById("flash-expire-input").value
  };
  if (!config.text) return;

  const prevFlash = appData.flashInfo;
  appData.flashInfo = JSON.stringify(config);
  toggleFlashInfoEditor(false);
  renderFlashInfo();

  if (!API_URL) return;
  if (btn) btn.disabled = true;
  showSyncPill("⏳ Publication de l'Info flash...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveFlashInfo",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        config
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("⚡ Info flash publiée !", true);
    } else {
      appData.flashInfo = prevFlash;
      renderFlashInfo();
      hideSyncPill();
      alert("❌ " + (json.message || "Mettez à jour Google Apps Script (V15) pour enregistrer l'Info flash."));
    }
  } catch (err) {
    appData.flashInfo = prevFlash;
    renderFlashInfo();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la publication de l'Info flash.");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function clearFlashInfo() {
  if (!isSuperAdminSession()) return;
  const ok = await confirmDeleteAction("Le bandeau Info flash de l'accueil", "Il ne sera plus affiché aux familles (vous pourrez en publier un nouveau à tout moment).");
  if (!ok) return;
  const prevFlash = appData.flashInfo;
  const config = { active: false, type: "info", text: "", expire: "" };
  appData.flashInfo = JSON.stringify(config);
  toggleFlashInfoEditor(false);
  renderFlashInfo();

  if (!API_URL) return;
  showSyncPill("⏳ Retrait de l'Info flash...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveFlashInfo",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        config
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Info flash retirée", true);
    } else {
      appData.flashInfo = prevFlash;
      renderFlashInfo();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors du retrait."));
    }
  } catch (err) {
    appData.flashInfo = prevFlash;
    renderFlashInfo();
    hideSyncPill();
  }
}

// -------------------- 2. AIDE INSTALLATION PWA & PARTAGE WHATSAPP --------------------
function isRunningStandalonePwa() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function initPwaInstallHelper() {
  const banner = document.getElementById("pwa-install-banner");
  if (!banner) return;
  let dismissed = false;
  try { dismissed = localStorage.getItem(PWA_BANNER_DISMISSED_KEY) === "1"; } catch (e) {}

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPwaPrompt = e;
    if (!isRunningStandalonePwa() && !dismissed) {
      banner.classList.remove("hidden");
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredPwaPrompt = null;
    banner.classList.add("hidden");
  });

  if (!isRunningStandalonePwa() && !dismissed) {
    banner.classList.remove("hidden");
  }
}

async function triggerPwaInstallOrGuide() {
  if (deferredPwaPrompt) {
    try {
      deferredPwaPrompt.prompt();
      const choice = await deferredPwaPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        dismissPwaBanner();
      }
      deferredPwaPrompt = null;
      return;
    } catch (e) {}
  }
  openPwaGuideModal();
}

function openPwaGuideModal() {
  const b = document.getElementById("pwa-guide-backdrop");
  if (b) {
    b.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closePwaGuideModal() {
  const b = document.getElementById("pwa-guide-backdrop");
  if (b) {
    b.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function dismissPwaBanner() {
  const banner = document.getElementById("pwa-install-banner");
  if (banner) banner.classList.add("hidden");
  try { localStorage.setItem(PWA_BANNER_DISMISSED_KEY, "1"); } catch (e) {}
}

function getAppBaseShareUrl(hashSuffix = "") {
  return window.location.origin + window.location.pathname + (hashSuffix || "");
}

function shareViaWhatsApp(messageText, hashSuffix = "") {
  const fullUrl = getAppBaseShareUrl(hashSuffix);
  const fullText = `${messageText}\n👉 ${fullUrl}`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function shareMenuOnWhatsApp() {
  const menu = appData.menuSemaine || {};
  const label = menu.titre ? `🍽️ Menu de la cantine (${menu.titre}) — Groupe scolaire de la Taffarette` : "🍽️ Menu de la cantine cette semaine — Groupe scolaire de la Taffarette";
  shareViaWhatsApp(`${label}\nConsultez le visuel du menu directement sur l'appli AIPE :`, "#menu");
}

function shareEventOnWhatsApp(eventId) {
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  const dateLine = formatEventDateTimeLine(ev);
  const msg = `📅 Rappel AIPE Ferrières-en-Brie :\n${ev.Titre}\n📆 ${dateLine}${ev.Lieu ? `\n📍 ${ev.Lieu}` : ""}`;
  shareViaWhatsApp(msg, "#agenda");
}

function sharePreventionOnWhatsApp(id) {
  const p = (appData.prevention || []).find(item => String(item.ID).trim() === String(id).trim());
  if (!p) return;
  const msg = `💛 Fiche Prévention AIPE (${p.Theme}) :\n${p.Titre_Fiche}`;
  shareViaWhatsApp(msg, "#prevention-" + encodeURIComponent(id));
}

// -------------------- 3. DOCS & CR (ANNÉE SCOLAIRE EN COURS) --------------------
function getEffectiveDocuments() {
  const rawList = (adminSession && adminDashboardData && Array.isArray(adminDashboardData.documents))
    ? adminDashboardData.documents
    : (appData.documents || []);
  if (rawList.length > 0 || hasServerDocuments) {
    return rawList;
  }
  return [DEFAULT_V15_DOCUMENT];
}

function setDocsFilter(school, btnEl) {
  currentDocsFilter = school || "Tous";
  document.querySelectorAll("#docs-filter-bar .chip").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderDocuments();
}

function toggleDocSummary(docId) {
  const key = String(docId);
  expandedDocIds[key] = !expandedDocIds[key];
  renderDocuments();
}

function shareDocOnWhatsApp(docId) {
  const doc = getEffectiveDocuments().find(d => String(d.ID) === String(docId));
  if (!doc) return;
  const msg = `📄 Document AIPE (${doc.Ecole} · ${doc.Annee_Scolaire || getCurrentSchoolYear()}) :\n${doc.Titre}\nConsultez le résumé et le PDF complet sur l'appli AIPE :`;
  shareViaWhatsApp(msg, "#documents");
}

function renderDocuments() {
  const currentYear = getCurrentSchoolYear();
  const yearBadge = document.getElementById("docs-school-year-badge");
  if (yearBadge) yearBadge.textContent = `📅 Année scolaire ${currentYear}`;
  const echYear = document.getElementById("badge-echanges-year");
  if (echYear) echYear.textContent = currentYear;

  const listEl = document.getElementById("docs-list");
  if (!listEl) return;

  const showArchived = Boolean(adminSession && document.getElementById("docs-show-archived") && document.getElementById("docs-show-archived").checked);
  const allDocs = getEffectiveDocuments();

  const visibleDocs = allDocs.filter(d => {
    const docYear = String(d.Annee_Scolaire || currentYear).trim();
    if (!showArchived && docYear !== currentYear) return false;
    if (currentDocsFilter === "Tous") return true;
    const ec = String(d.Ecole || "").trim().toLowerCase();
    const target = currentDocsFilter.toLowerCase();
    return ec === target || ec === "tous" || ec.includes(target);
  }).sort((a, b) => String(b.Date_Doc || "").localeCompare(String(a.Date_Doc || "")));

  if (!visibleDocs.length) {
    listEl.innerHTML = `
      <div class="card" style="text-align:center; padding:22px 14px;">
        <p style="color:var(--text-muted); font-size:0.9rem;">
          Aucun document publié pour « ${escapeHtml(currentDocsFilter)} » sur l'année scolaire ${escapeHtml(currentYear)} pour le moment.
        </p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = visibleDocs.map((d, idx) => {
    const idStr = String(d.ID);
    const lines = String(d.Resume || "").split("\n").map(s => s.trim()).filter(Boolean);
    if (expandedDocIds[idStr] === undefined && idx === 0) expandedDocIds[idStr] = true;
    const isExpanded = Boolean(expandedDocIds[idStr]);
    const fileHref = safeUrl(d.Fichier_Url, true);
    const isLocalFallback = idStr.startsWith("LOCAL-");
    const docYear = String(d.Annee_Scolaire || currentYear);

    return `
      <article class="doc-card">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="badge badge-mat">🏫 ${escapeHtml(d.Ecole || "Tous")}</span>
            <span class="badge badge-elem">${escapeHtml(d.Categorie || "Compte rendu CE")}</span>
            ${docYear !== currentYear ? `<span class="badge" style="background:#EDF2F5; color:#5C707A;">Archivé · ${escapeHtml(docYear)}</span>` : ""}
          </div>
          ${d.Date_Doc ? `<span style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">📅 ${escapeHtml(formatIsoFr(String(d.Date_Doc)))}</span>` : ""}
        </div>

        <h3 style="font-size:1rem; font-weight:800; color:var(--text); line-height:1.35; margin-bottom:4px;">${escapeHtml(d.Titre)}</h3>

        ${lines.length ? `
          <button type="button" class="doc-summary-toggle" onclick="toggleDocSummary('${escapeAttr(idStr)}')">
            ${isExpanded ? "▾ Masquer l'essentiel en 30 s" : "▸ Lire l'essentiel en 30 s"}
          </button>
          ${isExpanded ? `
            <div class="doc-summary-box">
              ${lines.map(line => `<div class="doc-summary-line">${escapeHtml(line)}</div>`).join("")}
            </div>
          ` : ""}
        ` : ""}

        <div class="doc-actions-row">
          ${fileHref ? `
            <a href="${escapeAttr(fileHref)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none; padding:8px 13px; font-size:0.82rem;">
              📥 Ouvrir le PDF complet
            </a>
          ` : ""}
          <button type="button" class="btn-wa-share" onclick="shareDocOnWhatsApp('${escapeAttr(idStr)}')">📤 Partager WhatsApp</button>
        </div>

        ${isSuperAdminSession() && !isLocalFallback ? `
          <div class="admin-actions" style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border);">
            <button type="button" class="btn-edit" onclick="openDocQuickForm('${escapeAttr(idStr)}')">✏️ Modifier</button>
            <button type="button" class="btn-del" onclick="deleteDocumentItem('${escapeAttr(idStr)}')">🗑️ Supprimer</button>
          </div>
        ` : ""}
      </article>
    `;
  }).join("");
}

function openDocQuickForm(id) {
  if (!isSuperAdminSession()) return;
  const box = document.getElementById("doc-quick-box");
  if (!box) return;
  const pool = getEffectiveDocuments();
  const doc = id ? pool.find(d => String(d.ID) === String(id)) : null;

  document.getElementById("doc-quick-title").textContent = doc ? "✏️ Modifier un document / compte rendu" : "➕ Publier un document / compte rendu";
  document.getElementById("doc-edit-id").value = doc ? doc.ID : "";
  document.getElementById("doc-titre").value = doc ? (doc.Titre || "") : "";
  document.getElementById("doc-ecole").value = doc ? (doc.Ecole || "Élémentaire") : "Élémentaire";
  document.getElementById("doc-categorie").value = doc ? (doc.Categorie || "Compte rendu CE") : "Compte rendu CE";
  document.getElementById("doc-date").value = doc ? String(doc.Date_Doc || "").slice(0, 10) : getLocalTodayIso();
  document.getElementById("doc-annee").value = doc ? (doc.Annee_Scolaire || getCurrentSchoolYear()) : getCurrentSchoolYear();
  document.getElementById("doc-resume").value = doc ? (doc.Resume || "") : "";
  document.getElementById("doc-url").value = doc ? (doc.Fichier_Url || "") : "";
  const statusEl = document.getElementById("doc-upload-status");
  if (statusEl) statusEl.textContent = "";
  const fileIn = document.getElementById("doc-file-input");
  if (fileIn) fileIn.value = "";

  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeDocQuickForm() {
  const box = document.getElementById("doc-quick-box");
  if (box) box.classList.add("hidden");
}

function handleDocFileSelect(e) {
  if (!isSuperAdminSession()) return;
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (file.size > 12 * 1024 * 1024) {
    alert("⚠️ Ce fichier dépasse 12 Mo. Compressez le PDF ou importez-le manuellement dans Google Drive puis collez son lien.");
    e.target.value = "";
    return;
  }
  const statusEl = document.getElementById("doc-upload-status");
  if (statusEl) statusEl.textContent = "⏳ Envoi du fichier vers Google Drive...";

  const reader = new FileReader();
  reader.onload = async ev => {
    try {
      const dataUrl = String(ev.target.result || "");
      const base64Data = dataUrl.split(",")[1];
      if (!API_URL) {
        document.getElementById("doc-url").value = dataUrl;
        if (statusEl) statusEl.textContent = "✅ Fichier chargé en mode local.";
        return;
      }
      const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "uploadDocumentFile",
          identifiant: adminSession.identifiant,
          motDePasse: adminSession.motDePasse,
          fileName: file.name || ("doc_" + Date.now() + ".pdf"),
          mimeType: file.type || "application/pdf",
          base64Data
        })
      });
      const json = await res.json();
      if (json.status === "success" && json.fileUrl) {
        document.getElementById("doc-url").value = json.fileUrl;
        if (statusEl) statusEl.textContent = "✅ PDF enregistré sur Google Drive !";
      } else {
        if (statusEl) statusEl.textContent = "❌ " + (json.message || "Échec de l'envoi (vérifiez Apps Script V15).");
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = "❌ Erreur de connexion lors de l'envoi.";
    }
  };
  reader.readAsDataURL(file);
}

async function submitDocQuickForm(e) {
  e.preventDefault();
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("doc-submit-btn");
  if (btn && btn.disabled) return;

  const id = document.getElementById("doc-edit-id").value;
  const item = {
    Titre: document.getElementById("doc-titre").value.trim(),
    Ecole: document.getElementById("doc-ecole").value,
    Categorie: document.getElementById("doc-categorie").value,
    Date_Doc: document.getElementById("doc-date").value || getLocalTodayIso(),
    Annee_Scolaire: document.getElementById("doc-annee").value.trim() || getCurrentSchoolYear(),
    Resume: document.getElementById("doc-resume").value.trim(),
    Fichier_Url: document.getElementById("doc-url").value.trim(),
    Statut: "Actif"
  };
  if (!item.Titre) return;

  if (btn) btn.disabled = true;
  closeDocQuickForm();
  showSyncPill("⏳ Enregistrement du document...");

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: id ? "editItem" : "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Documents",
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Document enregistré !", true);
    } else {
      hideSyncPill();
      alert("❌ " + (json.message || "Mettez à jour Google Apps Script (V15) pour gérer les documents."));
    }
  } catch (err) {
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement du document.");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function deleteDocumentItem(id) {
  if (!isSuperAdminSession()) return;
  const target = getEffectiveDocuments().find(d => String(d.ID) === String(id));
  const ok = await confirmDeleteAction(`Document / CR : ${target ? target.Titre : "ce document"}`);
  if (!ok) return;
  showSyncPill("⏳ Suppression du document...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Documents",
        id
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Document supprimé", true);
    } else {
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de la suppression."));
    }
  } catch (err) {
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

// -------------------- 4. SONDAGES ÉCLAIRS (VOTE PARENT + ÉDITION/SUPPRESSION DIRECTE RPE) --------------------
function getEffectiveSondages() {
  const rawList = (adminSession && adminDashboardData && Array.isArray(adminDashboardData.sondages))
    ? adminDashboardData.sondages
    : (appData.sondages || []);
  if (rawList.length > 0 || hasServerSondages) {
    return rawList;
  }
  return [DEFAULT_V15_POLL];
}

function parseSondageRecord(s) {
  let options = [];
  let votes = [];
  let remarques = [];
  try { options = JSON.parse(s.Options_JSON || "[]"); } catch (e) { options = []; }
  try { votes = JSON.parse(s.Votes_JSON || "[]"); } catch (e) { votes = []; }
  try { remarques = JSON.parse(s.Remarques_JSON || "[]"); } catch (e) { remarques = []; }
  while (votes.length < options.length) votes.push(0);
  const st = String(s.Statut || "Ouvert").trim();
  const isOpen = st.toLowerCase() === "ouvert" || st.toLowerCase() === "actif";
  const allowComment = String(s.Autoriser_Remarque || "Oui").trim().toLowerCase() !== "non";
  return {
    id: String(s.ID),
    titre: String(s.Titre || ""),
    ecole: String(s.Ecole || "Maternelle & Élémentaire"),
    dateCloture: String(s.Date_Cloture || "").slice(0, 10),
    options,
    votes: votes.map(n => Number(n) || 0),
    allowComment,
    remarques,
    statut: isOpen ? "Ouvert" : "Clôturé",
    isOpen,
    auteur: String(s.Auteur_RPE || "")
  };
}

function getLocalVotedMap() {
  try {
    return JSON.parse(localStorage.getItem(POLL_VOTES_STORAGE_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function setLocalVotedOption(pollId, optIndex) {
  try {
    const map = getLocalVotedMap();
    map[String(pollId)] = optIndex;
    localStorage.setItem(POLL_VOTES_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {}
}

function selectSondageOption(pollId, optIndex) {
  pollTempSelections[String(pollId)] = optIndex;
  renderSondages();
}

function shareSondageOnWhatsApp(pollId) {
  const found = getEffectiveSondages().find(s => String(s.ID) === String(pollId));
  if (!found) return;
  const msg = `📊 Sondage express AIPE (10 s, 100 % anonyme) :\n${found.Titre}\nDonnez votre avis ici :`;
  shareViaWhatsApp(msg, "#sondages");
}

function renderSondages() {
  const container = document.getElementById("sondages-list");
  if (!container) return;
  const list = getEffectiveSondages().map(parseSondageRecord);
  const votedMap = getLocalVotedMap();
  const barColors = ["#008FA3", "#7CB832", "#F28C28", "#E85A71", "#7E5CC2", "#006B7A"];

  if (!list.length) {
    container.innerHTML = `
      <div class="card" style="text-align:center; padding:24px 16px;">
        <div style="font-size:2rem; margin-bottom:6px;">📊</div>
        <h3 style="color:var(--primary-dark); margin-bottom:6px;">Aucun sondage en cours</h3>
        <p style="font-size:0.86rem; color:var(--text-muted);">
          Revenez bientôt pour donner votre avis avant la prochaine commission ou le prochain Conseil d'école !
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(p => {
    const total = p.votes.reduce((acc, v) => acc + v, 0);
    const myVote = Object.prototype.hasOwnProperty.call(votedMap, p.id) ? votedMap[p.id] : null;
    const selectedIdx = pollTempSelections[p.id] !== undefined ? pollTempSelections[p.id] : null;
    const showResults = !p.isOpen || myVote !== null || Boolean(adminSession);
    const isLocalFallback = p.id.startsWith("LOCAL-");
    const deadlineText = p.dateCloture ? `Clôture le ${formatIsoFr(p.dateCloture)}` : (p.isOpen ? "Consultation ouverte" : "Résultats clôturés");

    const barsHtml = p.options.map((label, idx) => {
      const count = p.votes[idx] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      const col = barColors[idx % barColors.length];
      const isMine = myVote === idx;
      return `
        <div class="poll-bar-track ${isMine ? "mine" : ""}">
          <div class="poll-bar-fill" style="width:${pct}%; background:${col};"></div>
          <div class="poll-bar-row">
            <span>${escapeHtml(label)} ${isMine ? `<strong style="color:${col}; font-size:0.75rem;">(Votre choix ✓)</strong>` : ""}</span>
            <span style="white-space:nowrap; color:${col}; font-weight:900;">${pct}% <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">(${count})</span></span>
          </div>
        </div>
      `;
    }).join("");

    const voteFormHtml = `
      <div>
        ${p.options.map((label, idx) => `
          <button type="button" class="poll-opt-btn ${selectedIdx === idx ? "selected" : ""}" onclick="selectSondageOption('${escapeAttr(p.id)}', ${idx})">
            <span>${escapeHtml(label)}</span>
            <span class="poll-radio-dot">${selectedIdx === idx ? "✓" : ""}</span>
          </button>
        `).join("")}
      </div>
      ${p.allowComment ? `
        <div style="margin-top:8px;">
          <input type="text" id="poll-comment-${escapeAttr(p.id)}" class="form-control" maxlength="280" placeholder="💬 Ajouter une précision anonyme (optionnel, sans nom d'enfant)...">
        </div>
      ` : ""}
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:10px;">
        <button type="button" class="btn-wa-share" onclick="shareSondageOnWhatsApp('${escapeAttr(p.id)}')">📤 Partager WhatsApp</button>
        <button type="button" id="poll-vote-btn-${escapeAttr(p.id)}" class="btn-primary" onclick="submitSondageVote('${escapeAttr(p.id)}')">🗳️ Valider mon avis</button>
      </div>
    `;

    return `
      <article class="poll-card ${p.isOpen ? "" : "closed"}">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="badge ${p.isOpen ? "badge-both" : ""}" style="${!p.isOpen ? "background:#EDF2F5; color:#5C707A;" : ""}">
              ${p.isOpen ? "🟢 Ouvert" : "🏁 Clôturé"}
            </span>
            <span class="badge badge-elem">🏫 ${escapeHtml(p.ecole)}</span>
          </div>
          <span style="font-size:0.76rem; font-weight:700; color:var(--text-muted);">
            ⏳ ${escapeHtml(deadlineText)} · <strong>${total}</strong> avis
          </span>
        </div>

        <h3 style="font-size:1.02rem; font-weight:800; color:var(--text); line-height:1.38; margin-bottom:10px;">
          ${escapeHtml(p.titre)}
        </h3>

        ${!showResults ? voteFormHtml : `
          <div>${barsHtml}</div>
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:10px;">
            <span style="font-size:0.78rem; font-weight:700; color:#3E6E0B;">
              ${myVote !== null ? "✅ Merci pour votre avis anonyme !" : (adminSession ? "👁️ Résultats en direct (vue RPE)" : "📢 Résultats finaux")}
            </span>
            <button type="button" class="btn-wa-share" onclick="shareSondageOnWhatsApp('${escapeAttr(p.id)}')">📤 Partager WhatsApp</button>
          </div>
        `}

        ${adminSession && p.remarques.length ? `
          <div class="poll-remarks-box">
            <div style="font-size:0.76rem; font-weight:800; color:var(--primary-dark); margin-bottom:4px;">
              💬 Remarques libres anonymes (${p.remarques.length}) — réservées aux RPE :
            </div>
            ${p.remarques.map(r => {
              const txt = typeof r === "string" ? r : (r.texte || "");
              const dt = (typeof r === "object" && r.date) ? ` (${r.date})` : "";
              return `<div class="poll-remark-item">« ${escapeHtml(txt)} »<span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(dt)}</span></div>`;
            }).join("")}
          </div>
        ` : ""}

        ${adminSession ? `
          <div class="admin-actions" style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border); flex-wrap:wrap;">
            ${isSuperAdminSession() ? `
              <button type="button" class="btn-edit" onclick="openPollQuickForm('${escapeAttr(p.id)}')">✏️ Modifier</button>
              <button type="button" class="btn-edit" onclick="toggleSondageStatusItem('${escapeAttr(p.id)}')" ${isLocalFallback ? "disabled title='Redéployez Apps Script V15 pour clôturer'" : ""}>
                ${p.isOpen ? "⏹️ Clôturer" : "▶️ Rouvrir"}
              </button>
            ` : ""}
            <button type="button" class="btn-edit" onclick="openPollSummaryModal('${escapeAttr(p.id)}')">📋 Synthèse</button>
            ${isSuperAdminSession() ? `<button type="button" class="btn-del" onclick="deleteSondageItem('${escapeAttr(p.id)}')">🗑️ Supprimer</button>` : ""}
          </div>
        ` : ""}
      </article>
    `;
  }).join("");
}

async function submitSondageVote(pollId) {
  const idx = pollTempSelections[String(pollId)];
  if (idx === undefined || idx === null) {
    alert("☝️ Veuillez d'abord sélectionner un choix de réponse.");
    return;
  }
  const commentEl = document.getElementById("poll-comment-" + pollId);
  const remarque = commentEl ? commentEl.value.trim() : "";
  const btn = document.getElementById("poll-vote-btn-" + pollId);
  if (btn) btn.disabled = true;

  // Mise à jour optimiste immédiate
  setLocalVotedOption(pollId, idx);
  const targetList = appData.sondages && appData.sondages.length ? appData.sondages : [DEFAULT_V15_POLL];
  const localItem = targetList.find(s => String(s.ID) === String(pollId));
  if (localItem) {
    try {
      const votes = JSON.parse(localItem.Votes_JSON || "[]");
      votes[idx] = (Number(votes[idx]) || 0) + 1;
      localItem.Votes_JSON = JSON.stringify(votes);
    } catch (e) {}
  }
  renderSondages();

  if (!API_URL || String(pollId).startsWith("LOCAL-")) {
    showSyncPill("✅ Merci ! Avis pris en compte.", true);
    return;
  }

  showSyncPill("⏳ Enregistrement de votre vote...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "voteSondage",
        sondageId: pollId,
        optionIndex: idx,
        remarque
      })
    });
    const json = await res.json();
    if (json.status === "success" && json.publicData) {
      applyPublicPayload(json.publicData);
      showSyncPill("✅ Merci ! Vote anonyme enregistré.", true);
    } else {
      hideSyncPill();
    }
  } catch (err) {
    hideSyncPill();
  }
}

function openPollQuickForm(id) {
  if (!isSuperAdminSession()) return;
  const box = document.getElementById("poll-quick-box");
  if (!box) return;
  const raw = id ? getEffectiveSondages().find(s => String(s.ID) === String(id)) : null;
  const parsed = raw ? parseSondageRecord(raw) : null;

  document.getElementById("poll-quick-title").textContent = parsed ? "✏️ Modifier ce sondage éclair" : "✨ Créer un sondage éclair";
  document.getElementById("poll-edit-id").value = (parsed && !parsed.id.startsWith("LOCAL-")) ? parsed.id : "";
  document.getElementById("poll-titre").value = parsed ? parsed.titre : "";
  document.getElementById("poll-ecole").value = parsed ? parsed.ecole : "Maternelle & Élémentaire";
  document.getElementById("poll-cloture").value = parsed ? parsed.dateCloture : "";
  document.getElementById("poll-options").value = parsed ? parsed.options.join("\n") : "";
  document.getElementById("poll-allow-comment").checked = parsed ? parsed.allowComment : true;

  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closePollQuickForm() {
  const box = document.getElementById("poll-quick-box");
  if (box) box.classList.add("hidden");
}

async function submitPollQuickForm(e) {
  e.preventDefault();
  if (!isSuperAdminSession()) return;
  const btn = document.getElementById("poll-submit-btn");
  if (btn && btn.disabled) return;

  const id = document.getElementById("poll-edit-id").value;
  const options = document.getElementById("poll-options").value.split("\n").map(s => s.trim()).filter(Boolean).slice(0, 6);
  if (options.length < 2) {
    alert("⚠️ Ajoutez au moins 2 choix de réponse (un par ligne).");
    return;
  }

  const item = {
    Titre: document.getElementById("poll-titre").value.trim(),
    Ecole: document.getElementById("poll-ecole").value,
    Date_Cloture: document.getElementById("poll-cloture").value,
    Options: options,
    Autoriser_Remarque: document.getElementById("poll-allow-comment").checked ? "Oui" : "Non"
  };

  if (btn) btn.disabled = true;
  closePollQuickForm();
  showSyncPill("⏳ Enregistrement du sondage...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveSondage",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        id,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Sondage enregistré !", true);
    } else {
      hideSyncPill();
      alert("❌ " + (json.message || "Mettez à jour Google Apps Script (V15) pour gérer les sondages."));
    }
  } catch (err) {
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement du sondage.");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function toggleSondageStatusItem(id) {
  if (!isSuperAdminSession() || String(id).startsWith("LOCAL-")) return;
  showSyncPill("⏳ Mise à jour du statut...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "toggleSondageStatus",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        id
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Statut du sondage mis à jour", true);
    } else {
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de la mise à jour."));
    }
  } catch (err) {
    hideSyncPill();
  }
}

async function deleteSondageItem(id) {
  if (!isSuperAdminSession()) return;
  const target = getEffectiveSondages().find(s => String(s.ID) === String(id));
  const ok = await confirmDeleteAction(
    `Sondage : ${target ? target.Titre : "ce sondage"}`,
    "Toutes les réponses et remarques anonymes associées seront également supprimées définitivement."
  );
  if (!ok) return;
  if (String(id).startsWith("LOCAL-")) {
    hasServerSondages = true;
    appData.sondages = [];
    renderSondages();
    updateHomeQuickBadges();
    return;
  }
  showSyncPill("⏳ Suppression du sondage...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Sondages",
        id
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      if (json.adminData) adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      showSyncPill("✅ Sondage supprimé", true);
    } else {
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de la suppression."));
    }
  } catch (err) {
    hideSyncPill();
    alert("❌ Erreur de connexion lors de la suppression.");
  }
}

function openPollSummaryModal(id) {
  if (!adminSession) return;
  const raw = getEffectiveSondages().find(s => String(s.ID) === String(id));
  if (!raw) return;
  const p = parseSondageRecord(raw);
  const total = p.votes.reduce((a, b) => a + b, 0);
  const denom = total || 1;
  const lines = [
    `SYNTHÈSE SONDAGE AIPE — ${p.ecole}`,
    `Question : ${p.titre}`,
    `Total des réponses : ${total} famille(s) (anonyme)`,
    ``,
    `Résultats :`,
    ...p.options.map((o, i) => `- ${o} : ${Math.round(((p.votes[i] || 0) / denom) * 100)}% (${p.votes[i] || 0} avis)`),
    ...(p.remarques.length ? [``, `Remarques anonymes remontées :`, ...p.remarques.map(r => `• "${typeof r === "string" ? r : (r.texte || "")}"`)] : [])
  ];
  const ta = document.getElementById("poll-summary-textarea");
  if (ta) ta.value = lines.join("\n");
  const modal = document.getElementById("poll-summary-backdrop");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closePollSummaryModal() {
  const modal = document.getElementById("poll-summary-backdrop");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function copyPollSummaryText() {
  const ta = document.getElementById("poll-summary-textarea");
  if (!ta) return;
  ta.select();
  try { navigator.clipboard.writeText(ta.value); } catch (e) {}
  showSyncPill("📋 Synthèse copiée !", true);
}

function updateHomeQuickBadges() {
  const currentYear = getCurrentSchoolYear();
  const docsCount = getEffectiveDocuments().filter(d => String(d.Annee_Scolaire || currentYear).trim() === currentYear).length;
  const openPollsCount = getEffectiveSondages().map(parseSondageRecord).filter(p => p.isOpen).length;

  const badgeDocs = document.getElementById("badge-home-docs");
  if (badgeDocs) badgeDocs.textContent = docsCount > 0 ? `${docsCount} doc · ${currentYear}` : currentYear;

  const badgePolls = document.getElementById("badge-home-polls");
  if (badgePolls) badgePolls.textContent = openPollsCount > 0 ? `${openPollsCount} en cours` : "Consulter";

  const echPolls = document.getElementById("badge-echanges-polls");
  if (echPolls) {
    echPolls.textContent = openPollsCount > 0
      ? `${openPollsCount} consultation${openPollsCount > 1 ? "s" : ""} anonyme${openPollsCount > 1 ? "s" : ""} en cours`
      : "Consultations anonymes des familles";
  }
}

// -------------------- 5. ESPACE RPE : JOURNAL D'ACTIVITÉ & MOT DE PASSE INDIVIDUEL --------------------
function renderAdminActivityTab(box) {
  if (!adminSession || !box) return;
  const logs = (adminDashboardData && Array.isArray(adminDashboardData.activityLog)) ? adminDashboardData.activityLog : [];
  box.innerHTML = `
    <div class="card">
      <h3 style="color:var(--primary-dark); margin-bottom:4px;">🕒 Journal d'activité de l'équipe RPE</h3>
      <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:14px;">
        Visualisez les dernières publications et modifications effectuées par l'équipe pour éviter les doublons.
      </p>
      ${logs.length ? logs.map(item => `
        <div class="activity-log-item">
          <span style="font-size:1.1rem;" aria-hidden="true">📝</span>
          <div style="flex:1; min-width:0;">
            <div style="font-size:0.86rem;">
              <strong>${escapeHtml(item.Auteur || "RPE")}</strong> — ${escapeHtml(item.Action || "")}
            </div>
            ${item.Detail ? `<div style="font-size:0.8rem; color:var(--text); margin-top:2px;">${escapeHtml(item.Detail)}</div>` : ""}
            <div class="activity-log-meta">${escapeHtml(item.Date_Heure || "")}</div>
          </div>
        </div>
      `).join("") : `
        <p style="font-size:0.86rem; color:var(--text-muted);">
          Aucune activité enregistrée pour le moment. Les actions de l'équipe apparaîtront ici automatiquement dès le déploiement de Google Apps Script V15.
        </p>
      `}
    </div>
  `;
}

function renderAdminAccountTab(box) {
  if (!adminSession || !box) return;
  const isSuper = isSuperAdminSession();
  const roleLabel = isSuper ? "👑 SuperAdmin (accès complet)" : "🛡️ RPE_Admin (gestion du quotidien)";
  const scopeDesc = isSuper
    ? "Tous les droits : Menu, Agenda (+ albums photos), Questions/FAQ, Statistiques de visites, Journal d'activité, Info flash, Actualités, Docs & CR, Sondages éclairs, Prévention, Équipe RPE, Écoles et Thèmes."
    : "Gestion du quotidien : Menu de la semaine, Agenda (+ évènements de l'année & albums photos), Questions reçues / FAQ, Statistiques de visites, Journal d'activité et votre mot de passe.";
  box.innerHTML = `
    <div class="card" style="max-width:520px;">
      <h3 style="color:var(--primary-dark); margin-bottom:4px;">🔑 Mon compte RPE</h3>
      <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:10px;">
        Connecté en tant que <strong>${escapeHtml(adminSession.nomAffiche)}</strong> (identifiant : <code>${escapeHtml(adminSession.identifiant)}</code>).
      </p>
      <div style="background:var(--primary-light); border:1px solid #B6E0E7; border-radius:10px; padding:10px 12px; margin-bottom:14px; font-size:0.82rem;">
        <div style="font-weight:700; color:var(--primary-dark); margin-bottom:3px;">${roleLabel}</div>
        <div style="color:var(--text-muted);">${scopeDesc}</div>
      </div>
      ${shouldPromptFirstPasswordChange(adminSession) ? `
        <div style="background:#FFF7E6; border:1px solid #F5C242; border-radius:10px; padding:9px 12px; margin-bottom:12px; font-size:0.82rem; color:#7A4B00;">
          ⚠️ <strong>Mot de passe provisoire détecté :</strong> pensez à choisir un mot de passe personnel ci-dessous.
        </div>
      ` : ""}
      <h4 style="color:var(--primary-dark); margin-bottom:8px; font-size:0.92rem;">Personnaliser mon mot de passe</h4>
      <form id="change-own-pwd-form" onsubmit="submitChangeOwnPassword(event)">
        <div class="form-group">
          <label>Mot de passe actuel *</label>
          <div class="pwd-input-wrap">
            <input type="password" id="own-pwd-current" class="form-control" required autocomplete="current-password">
            <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility('own-pwd-current', this)" aria-label="Afficher le mot de passe" aria-pressed="false" title="Afficher / masquer le mot de passe">${PWD_EYE_OPEN_SVG}</button>
          </div>
        </div>
        <div class="form-group">
          <label>Nouveau mot de passe (6 caractères minimum) *</label>
          <div class="pwd-input-wrap">
            <input type="password" id="own-pwd-new" class="form-control" required minlength="6" autocomplete="new-password">
            <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility('own-pwd-new', this)" aria-label="Afficher le mot de passe" aria-pressed="false" title="Afficher / masquer le mot de passe">${PWD_EYE_OPEN_SVG}</button>
          </div>
        </div>
        <div class="form-group">
          <label>Confirmer le nouveau mot de passe *</label>
          <div class="pwd-input-wrap">
            <input type="password" id="own-pwd-confirm" class="form-control" required minlength="6" autocomplete="new-password">
            <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility('own-pwd-confirm', this)" aria-label="Afficher le mot de passe" aria-pressed="false" title="Afficher / masquer le mot de passe">${PWD_EYE_OPEN_SVG}</button>
          </div>
        </div>
        <button type="submit" id="btn-change-own-pwd" class="btn-primary">💾 Mettre à jour mon mot de passe</button>
        <p id="own-pwd-feedback" style="margin-top:8px; font-size:0.83rem; font-weight:700;"></p>
      </form>
    </div>
  `;
}

async function submitChangeOwnPassword(e) {
  e.preventDefault();
  if (!adminSession) return;
  const currentPwd = document.getElementById("own-pwd-current").value.trim();
  const newPwd = document.getElementById("own-pwd-new").value.trim();
  const confirmPwd = document.getElementById("own-pwd-confirm").value.trim();
  const fb = document.getElementById("own-pwd-feedback");
  const btn = document.getElementById("btn-change-own-pwd");

  if (currentPwd !== String(adminSession.motDePasse || "").trim()) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Le mot de passe actuel est incorrect."; }
    return;
  }
  if (newPwd.length < 6) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Choisissez au moins 6 caractères."; }
    return;
  }
  if (newPwd !== confirmPwd) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Les deux nouveaux mots de passe ne correspondent pas."; }
    return;
  }

  if (btn) btn.disabled = true;
  if (fb) { fb.style.color = "var(--primary-dark)"; fb.textContent = "⏳ Mise à jour sécurisée..."; }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "changeOwnPassword",
        identifiant: adminSession.identifiant,
        motDePasse: currentPwd,
        nouveauMotDePasse: newPwd
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminSession.motDePasse = newPwd;
      adminSession.mustChangePassword = false;
      markLocalPasswordPersonalized(adminSession.identifiant);
      try { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession)); } catch (se) {}
      if (json.adminData) adminDashboardData = json.adminData;
      e.target.reset();
      if (fb) { fb.style.color = "#3E6E0B"; fb.textContent = "✅ Mot de passe mis à jour ! Votre session utilise déjà le nouveau mot de passe."; }
      showSyncPill("🔑 Mot de passe mis à jour !", true);
    } else {
      if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ " + (json.message || "Échec de la mise à jour (vérifiez Apps Script V15)."); }
    }
  } catch (err) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Erreur de connexion au serveur."; }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function getLocalPwdPersonalizedKey(identifiant) {
  return "aipe_pwd_personalized_" + String(identifiant || "").trim().toLowerCase();
}

function markLocalPasswordPersonalized(identifiant) {
  try {
    if (identifiant) localStorage.setItem(getLocalPwdPersonalizedKey(identifiant), "1");
  } catch (e) {}
}

function shouldPromptFirstPasswordChange(sessionObj) {
  if (!sessionObj || !sessionObj.identifiant) return false;
  try {
    if (localStorage.getItem(getLocalPwdPersonalizedKey(sessionObj.identifiant)) === "1") {
      return false;
    }
  } catch (e) {}
  if (typeof sessionObj.mustChangePassword === "boolean") {
    return sessionObj.mustChangePassword;
  }
  return true;
}

function openFirstPasswordModal() {
  if (!adminSession) return;
  const backdrop = document.getElementById("first-pwd-backdrop");
  if (!backdrop) return;
  // Proposition unique : on enregistre immédiatement qu'elle a été affichée pour ce compte
  adminSession.mustChangePassword = false;
  markLocalPasswordPersonalized(adminSession.identifiant);
  try { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession)); } catch (se) {}

  const nameEl = document.getElementById("first-pwd-welcome-name");
  if (nameEl) nameEl.textContent = adminSession.nomAffiche || adminSession.identifiant;
  const form = document.getElementById("first-pwd-form");
  if (form) form.reset();
  const fb = document.getElementById("first-pwd-feedback");
  if (fb) fb.textContent = "";
  backdrop.classList.add("open");
  setTimeout(() => {
    const inp = document.getElementById("first-pwd-new");
    if (inp) inp.focus();
  }, 80);
}

function closeFirstPasswordModal() {
  const backdrop = document.getElementById("first-pwd-backdrop");
  const wasOpen = Boolean(backdrop && backdrop.classList.contains("open"));
  if (backdrop) {
    backdrop.classList.remove("open");
    resetPasswordFieldsIn(backdrop);
  }
  if (wasOpen && adminSession) {
    adminSession.mustChangePassword = false;
    markLocalPasswordPersonalized(adminSession.identifiant);
    try { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession)); } catch (se) {}
  }
}

async function submitFirstPasswordChange(e) {
  e.preventDefault();
  if (!adminSession) return;
  const newPwd = document.getElementById("first-pwd-new").value.trim();
  const confirmPwd = document.getElementById("first-pwd-confirm").value.trim();
  const fb = document.getElementById("first-pwd-feedback");
  const btn = document.getElementById("btn-first-pwd-submit");

  if (newPwd.length < 6) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Choisissez au moins 6 caractères."; }
    return;
  }
  if (newPwd !== confirmPwd) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Les deux mots de passe ne correspondent pas."; }
    return;
  }
  if (newPwd === String(adminSession.motDePasse || "").trim()) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "⚠️ Choisissez un mot de passe différent du mot de passe provisoire (ou cliquez sur « Garder mon mot de passe actuel »)."; }
    return;
  }

  if (btn) btn.disabled = true;
  if (fb) { fb.style.color = "var(--primary-dark)"; fb.textContent = "⏳ Enregistrement sécurisé..."; }

  try {
    if (!API_URL) {
      adminSession.motDePasse = newPwd;
      adminSession.mustChangePassword = false;
      markLocalPasswordPersonalized(adminSession.identifiant);
      closeFirstPasswordModal();
      showSyncPill("🔑 Mot de passe enregistré (démo)", true);
      return;
    }
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "changeOwnPassword",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        nouveauMotDePasse: newPwd
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminSession.motDePasse = newPwd;
      adminSession.mustChangePassword = false;
      markLocalPasswordPersonalized(adminSession.identifiant);
      try { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession)); } catch (se) {}
      if (json.adminData) adminDashboardData = json.adminData;
      closeFirstPasswordModal();
      showSyncPill("🔑 Mot de passe personnalisé avec succès !", true);
      if (currentAdminTab === "compte") renderAdminTab("compte");
    } else {
      if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ " + (json.message || "Erreur lors de l'enregistrement."); }
    }
  } catch (err) {
    if (fb) { fb.style.color = "#B82E46"; fb.textContent = "❌ Erreur de connexion au serveur."; }
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function keepCurrentPasswordPermanently() {
  if (!adminSession) return;
  adminSession.mustChangePassword = false;
  markLocalPasswordPersonalized(adminSession.identifiant);
  try { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(adminSession)); } catch (se) {}
  closeFirstPasswordModal();
  if (currentAdminTab === "compte") renderAdminTab("compte");
  if (!API_URL) return;
  try {
    await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "confirmKeepCurrentPassword",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse
      })
    });
  } catch (e) {}
}

// =========================================================================
// ========== V17 : PRÉVENTION THÉMATIQUE ILLUSTRÉE & MINI-QUIZ 4Q ==========
// =========================================================================

function getPrevQuizState(themeId, age) {
  const key = `${themeId}_${age}`;
  if (!prevQuizState[key]) prevQuizState[key] = { idx: 0, answers: [] };
  return prevQuizState[key];
}

function setPreventionAgeMode(age) {
  prevAgeMode = age === "elem" ? "elem" : "mat";
  document.querySelectorAll("#prev-hub-age-switch .prev-age-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.age === prevAgeMode);
  });
  renderPreventionThemesHub();
  if (activePrevThemeId) {
    renderPreventionThemePage();
  }
}

function renderPreventionThemesHub() {
  const grid = document.getElementById("prev-themes-hub-grid");
  if (!grid || typeof PREVENTION_THEMES_CATALOG === "undefined") return;

  grid.innerHTML = PREVENTION_THEMES_CATALOG.map(t => {
    const imgUrl = (t.images && t.images[prevAgeMode]) || "";
    const ageLabel = prevAgeMode === "mat" ? "🧸 3-6 ans" : "🎒 6-11 ans";
    return `
      <button type="button" class="prev-theme-hub-card ${escapeAttr(t.universe)}" onclick="openPreventionThemePage('${escapeAttr(t.id)}', 'comprendre')">
        <div class="prev-hub-illus-frame">
          <img src="${escapeAttr(imgUrl)}" alt="Illustration ${escapeAttr(t.title)}" loading="lazy">
          <span class="prev-hub-badge-float">${t.icon} ${escapeHtml(t.badge)}</span>
        </div>
        <div style="padding:2px 4px;">
          <div class="prev-hub-card-title">${escapeHtml(t.title)}</div>
          <div class="prev-hub-card-desc">${escapeHtml(t.tagline)}</div>
        </div>
        <div class="prev-hub-card-foot">
          <span>${ageLabel} · Quiz 4 questions</span>
          <span>Ouvrir →</span>
        </div>
      </button>
    `;
  }).join("");
}

function openPreventionThemePage(themeId, initialSubTab = "comprendre") {
  if (typeof PREVENTION_THEMES_CATALOG === "undefined") return;
  const t = PREVENTION_THEMES_CATALOG.find(item => item.id === themeId);
  if (!t) return;

  activePrevThemeId = t.id;
  activePrevSubTab = initialSubTab || "comprendre";
  activePreventionId = null;

  const listView = document.getElementById("prevention-list-view");
  const detailView = document.getElementById("prevention-detail-view");
  const themeView = document.getElementById("prevention-theme-view");
  if (listView) listView.classList.add("hidden");
  if (detailView) detailView.classList.add("hidden");
  if (themeView) themeView.classList.remove("hidden");

  trackPreventionConsultation();

  try {
    history.replaceState(null, "", "#prevention-theme-" + encodeURIComponent(t.id));
  } catch (e) {}

  renderPreventionThemePage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closePreventionThemePage() {
  activePrevThemeId = null;
  const listView = document.getElementById("prevention-list-view");
  const themeView = document.getElementById("prevention-theme-view");
  if (themeView) {
    themeView.classList.add("hidden");
    themeView.innerHTML = "";
  }
  if (listView) listView.classList.remove("hidden");
  if (String(window.location.hash || "").startsWith("#prevention-theme-")) {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {}
  }
}

function setPrevThemeSubTab(subTab) {
  activePrevSubTab = subTab || "comprendre";
  renderPreventionThemePage();
}

function pickPrevWeather(key) {
  prevPickedWeather = key;
  renderPreventionThemePage();
}

function answerPrevQuizOption(themeId, optIdx) {
  const t = PREVENTION_THEMES_CATALOG.find(item => item.id === themeId);
  if (!t) return;
  const st = getPrevQuizState(themeId, prevAgeMode);
  const qObj = t.childByAge[prevAgeMode].quiz[st.idx];
  if (!qObj || !qObj.opts[optIdx]) return;
  st.answers[st.idx] = { optIdx, good: Boolean(qObj.opts[optIdx].good) };
  renderPreventionThemePage();
}

function nextPrevQuizQuestion(themeId) {
  const st = getPrevQuizState(themeId, prevAgeMode);
  st.idx += 1;
  renderPreventionThemePage();
}

function resetPrevQuiz(themeId) {
  prevQuizState[`${themeId}_${prevAgeMode}`] = { idx: 0, answers: [] };
  renderPreventionThemePage();
}

function sharePreventionThemeOnWhatsApp(themeId) {
  const t = PREVENTION_THEMES_CATALOG.find(item => item.id === themeId);
  if (!t) return;
  const ageTxt = prevAgeMode === "mat" ? "Maternelle (3-6 ans)" : "Élémentaire (6-11 ans)";
  const msg = `${t.icon} Espace Prévention AIPE Ferrières-en-Brie — « ${t.title} » (${ageTxt})\nIllustrations, conseils parents, activité famille et mini-quiz enfant :`;
  shareViaWhatsApp(msg, "#prevention-theme-" + encodeURIComponent(t.id));
}

function getRelatedSheetPostsForTheme(themeObj) {
  const allPosts = getCustomRpePreventionPosts();
  const kws = (themeObj.matchKeywords || []).map(k => k.toLowerCase());
  const exact = String(themeObj.sheetThemeName || themeObj.title || "").toLowerCase();
  return allPosts.filter(p => {
    const th = String(p.Theme || "").toLowerCase();
    const ti = String(p.Titre_Fiche || "").toLowerCase();
    if (th === exact) return true;
    return kws.some(k => th.includes(k) || ti.includes(k));
  });
}

function renderPrevThemeQuizWidget(t, ageBlock) {
  const st = getPrevQuizState(t.id, prevAgeMode);
  const total = ageBlock.quiz.length;
  const finished = st.idx >= total;

  const dotsHtml = ageBlock.quiz.map((_, i) => {
    const ans = st.answers[i];
    let cls = "";
    let txt = String(i + 1);
    if (ans) { cls = ans.good ? "done-ok" : "done-try"; txt = ans.good ? "★" : "!"; }
    else if (i === st.idx) { cls = "current"; }
    return `<span class="prev-quiz-dot ${cls}">${txt}</span>`;
  }).join("");

  if (finished) {
    const score = st.answers.filter(a => a && a.good).length;
    const stars = "⭐".repeat(Math.max(1, score));
    return `
      <div class="prev-quiz-box" style="text-align:center;">
        <div style="font-size:2rem; margin-bottom:4px;">🏆</div>
        <div style="font-size:1rem; font-weight:900; color:var(--t-dark);">Bravo ! Mini-quiz terminé !</div>
        <div style="font-size:1.3rem; margin:6px 0;">${stars}</div>
        <p style="font-size:0.86rem; font-weight:800; color:var(--text); margin-bottom:8px;">
          Score : ${score} / ${total} bonnes réponses (${prevAgeMode === "mat" ? "Maternelle 3-6 ans" : "Élémentaire 6-11 ans"})
        </p>
        <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:12px;">
          L'essentiel est d'en discuter ensemble à la maison : chaque question aide à prendre les bons réflexes !
        </p>
        <button type="button" class="btn-primary" style="background:var(--t-main); border-radius:999px;" onclick="resetPrevQuiz('${escapeAttr(t.id)}')">
          ↺ Rejouer le quiz
        </button>
      </div>
    `;
  }

  const qObj = ageBlock.quiz[st.idx];
  const currentAns = st.answers[st.idx];

  return `
    <div class="prev-quiz-box">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:9px;">
        <span style="background:var(--t-main); color:#fff; font-size:0.7rem; font-weight:900; padding:3px 10px; border-radius:999px;">
          🌟 MINI-QUIZ (${st.idx + 1} / ${total}) — ET TOI, TU FAIS QUOI ?
        </span>
        <div class="prev-quiz-dots">${dotsHtml}</div>
      </div>

      <p style="font-size:0.9rem; font-weight:800; color:var(--text); margin-bottom:10px; line-height:1.4;">${escapeHtml(qObj.q)}</p>

      <div>
        ${qObj.opts.map((opt, idx) => {
          const isPicked = currentAns && currentAns.optIdx === idx;
          const cls = isPicked ? (opt.good ? "good" : "gentle") : "";
          return `
            <button type="button" class="prev-quiz-opt ${cls}" onclick="answerPrevQuizOption('${escapeAttr(t.id)}', ${idx})">
              <span style="font-size:1.25rem; flex-shrink:0;">${opt.ico}</span>
              <span>${escapeHtml(opt.t)}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${currentAns ? `
        <div class="prev-quiz-fb ${currentAns.good ? "good" : "gentle"}">
          <span style="flex:1; min-width:190px;">${escapeHtml(qObj.opts[currentAns.optIdx].fb)}</span>
          <button type="button" onclick="nextPrevQuizQuestion('${escapeAttr(t.id)}')" style="background:var(--t-main); color:#fff; border:none; border-radius:999px; padding:7px 14px; font-size:0.78rem; font-weight:800; cursor:pointer; white-space:nowrap;">
            ${st.idx + 1 < total ? "Question suivante →" : "Voir mon score 🏆"}
          </button>
        </div>
      ` : ""}
    </div>
  `;
}

function renderPreventionThemePage() {
  const box = document.getElementById("prevention-theme-view");
  if (!box || !activePrevThemeId || typeof PREVENTION_THEMES_CATALOG === "undefined") return;
  const t = PREVENTION_THEMES_CATALOG.find(item => item.id === activePrevThemeId);
  if (!t) return;

  const ageBlock = t.childByAge[prevAgeMode];
  const imgUrl = (t.images && t.images[prevAgeMode]) || "";
  const imgCap = `${t.icon} ${t.title} (${prevAgeMode === "mat" ? "Maternelle 3-6 ans" : "Élémentaire 6-11 ans"})`;

  let bodyHtml = "";
  if (activePrevSubTab === "comprendre") {
    bodyHtml = `
      <div class="prev-story-illus-card">
        <div role="button" tabindex="0" data-url="${escapeAttr(imgUrl)}" data-caption="${escapeAttr(imgCap)}" onclick="openImageLightboxFromEl(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openImageLightboxFromEl(this);}" title="Toucher pour agrandir l'illustration">
          <img src="${escapeAttr(imgUrl)}" alt="${escapeAttr(imgCap)}">
        </div>
        <div class="prev-story-caption-row">
          <p class="prev-story-prompt">${escapeHtml(ageBlock.imagePrompt)}</p>
          <button type="button" class="chip" data-url="${escapeAttr(imgUrl)}" data-caption="${escapeAttr(imgCap)}" onclick="openImageLightboxFromEl(this)" style="font-size:0.74rem; padding:4px 10px;">🔍 Agrandir</button>
        </div>
      </div>

      <div class="prev-content-block">
        <div style="font-size:0.74rem; font-weight:900; color:var(--t-dark); margin-bottom:4px;">✨ LE PETIT MESSAGE POUR TOI</div>
        <p style="font-size:0.9rem; font-weight:700; color:var(--text); line-height:1.5;">${escapeHtml(t.heroLead)}</p>
      </div>

      <div class="prev-content-block tinted">
        <h3 style="font-size:0.94rem; font-weight:900; color:var(--t-dark); margin-bottom:10px;">${escapeHtml(ageBlock.heading)}</h3>
        <div class="prev-rules-grid">
          ${ageBlock.tiles.map(tile => `
            <div class="prev-rule-tile">
              <div class="prev-rule-ico" aria-hidden="true">${tile.ico}</div>
              <div class="prev-rule-text">${escapeHtml(tile.text)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      ${renderPrevThemeQuizWidget(t, ageBlock)}

      <div class="prev-mantra-box">
        <span style="font-size:1.65rem;" aria-hidden="true">🧠</span>
        <div>
          <div style="font-size:0.7rem; font-weight:900; color:var(--t-dark); text-transform:uppercase;">Phrase essentielle à retenir</div>
          <div style="font-size:0.9rem; font-weight:900; color:var(--text); line-height:1.38;">« ${escapeHtml(t.mantra)} »</div>
        </div>
      </div>

      <div class="prev-shortcuts-duo">
        <button type="button" class="prev-shortcut-btn" onclick="setPrevThemeSubTab('parents')">
          <div style="font-size:0.84rem; font-weight:900; color:var(--t-dark);">💬 Comment en parler avec mon enfant ? →</div>
          <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px;">Phrases utiles, repères locaux & conseils</div>
        </button>
        <button type="button" class="prev-shortcut-btn" onclick="setPrevThemeSubTab('ressources')">
          <div style="font-size:0.84rem; font-weight:900; color:var(--t-dark);">📚 Nos ressources et nos livres →</div>
          <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px;">Sélection 3-6 / 6-11 ans & liens officiels</div>
        </button>
      </div>
    `;
  } else if (activePrevSubTab === "parents") {
    bodyHtml = `
      <div class="prev-content-block">
        <h3 style="font-size:0.98rem; font-weight:900; color:var(--t-dark); margin-bottom:10px;">👨‍👩‍👧‍👦 Comment en parler avec mon enfant ?</h3>
        ${t.parents.tips.map(tip => `
          <div style="display:flex; align-items:flex-start; gap:8px; font-size:0.86rem; line-height:1.48; margin-bottom:8px;">
            <span style="width:8px; height:8px; border-radius:50%; background:var(--t-main); margin-top:7px; flex-shrink:0;"></span>
            <span>${escapeHtml(tip)}</span>
          </div>
        `).join("")}
      </div>

      <div class="prev-content-block tinted">
        <h4 style="font-size:0.88rem; font-weight:900; color:var(--t-dark); margin-bottom:8px;">💬 Des phrases concrètes qui aident vraiment</h4>
        ${t.parents.goodPhrases.map(ph => `<div class="prev-phrase-quote">${escapeHtml(ph)}</div>`).join("")}
      </div>

      <div class="prev-content-block" style="background:#FFF8F8; border-color:#F3CDD5;">
        <h4 style="font-size:0.88rem; font-weight:900; color:var(--t-dark); margin-bottom:8px;">${escapeHtml(t.parents.protocolTitle)}</h4>
        ${t.parents.protocolSteps.map(st => `<div style="font-size:0.84rem; line-height:1.48; margin-bottom:5px;">• ${escapeHtml(st)}</div>`).join("")}
      </div>
    `;
  } else if (activePrevSubTab === "activite") {
    const weatherMessages = {
      soleil: "Super ! Qu'est-ce qui t'a donné le sourire aujourd'hui ?",
      nuage: "Une journée avec des hauts et des bas : raconte un bon moment et un moment bof !",
      pluie: "Un peu de tristesse ou de fatigue ? Un câlin ou un moment calme ferait du bien.",
      orage: "De la colère ou de la frustration ! On respire ensemble et on met des mots dessus."
    };
    const weatherHtml = t.activity.interactiveWeather ? `
      <div class="prev-weather-grid">
        ${[
          { k: "soleil", em: "☀️", lb: "Ensoleillé" },
          { k: "nuage", em: "🌤️", lb: "Changeant" },
          { k: "pluie", em: "🌧️", lb: "Pluvieux" },
          { k: "orage", em: "⛈️", lb: "Orageux" }
        ].map(w => `
          <button type="button" class="prev-weather-btn ${prevPickedWeather === w.k ? "picked" : ""}" onclick="pickPrevWeather('${w.k}')">
            <div style="font-size:1.5rem;">${w.em}</div>
            <div style="font-size:0.72rem; font-weight:800; margin-top:2px;">${w.lb}</div>
          </button>
        `).join("")}
      </div>
      ${prevPickedWeather ? `
        <div style="background:#EFF8E4; border:1px solid #C8E5A3; border-radius:12px; padding:9px 12px; font-size:0.82rem; font-weight:700; color:#3D6909; margin-bottom:10px;">
          💬 ${escapeHtml(weatherMessages[prevPickedWeather] || "")}
        </div>
      ` : ""}
    ` : "";

    bodyHtml = `
      <div class="prev-content-block">
        <h3 style="font-size:1rem; font-weight:900; color:var(--t-dark); margin-bottom:6px;">${escapeHtml(t.activity.title)}</h3>
        <p style="font-size:0.84rem; color:var(--text-muted); line-height:1.5; margin-bottom:10px;">${escapeHtml(t.activity.desc)}</p>
        ${weatherHtml}
        ${t.activity.steps.map(st => `
          <div style="background:var(--t-soft); border:1px solid var(--t-border); border-radius:13px; padding:10px 12px; font-size:0.84rem; line-height:1.45; margin-bottom:8px;">
            ${escapeHtml(st)}
          </div>
        `).join("")}
        <div style="background:#FFF8E6; border:1px dashed #E6B13A; border-radius:13px; padding:10px 12px; font-size:0.82rem; font-weight:700; color:#7A5400;">
          💡 ${escapeHtml(t.activity.bonus)}
        </div>
      </div>
    `;
  } else {
    const relatedPosts = getRelatedSheetPostsForTheme(t);
    bodyHtml = `
      <div class="prev-content-block">
        <h3 style="font-size:0.96rem; font-weight:900; color:var(--t-dark); margin-bottom:10px;">📚 Nos lectures conseillées par âge</h3>
        <div class="prev-books-grid">
          <div>
            <div style="font-size:0.78rem; font-weight:900; color:var(--primary-dark); margin-bottom:6px;">🧸 Maternelles (3-6 ans)</div>
            ${t.books.mat.map(b => `
              <div class="prev-book-card">
                <div style="font-size:0.86rem; font-weight:900; color:var(--text);">📖 ${escapeHtml(b.title)}</div>
                <div style="font-size:0.76rem; font-weight:700; color:var(--primary); margin:2px 0;">${escapeHtml(b.author)}</div>
                <div style="font-size:0.78rem; color:var(--text-muted); line-height:1.4;">${escapeHtml(b.why)}</div>
              </div>
            `).join("")}
          </div>
          <div>
            <div style="font-size:0.78rem; font-weight:900; color:#A15004; margin-bottom:6px;">🎒 Élémentaires (6-11 ans)</div>
            ${t.books.elem.map(b => `
              <div class="prev-book-card">
                <div style="font-size:0.86rem; font-weight:900; color:var(--text);">📖 ${escapeHtml(b.title)}</div>
                <div style="font-size:0.76rem; font-weight:700; color:#E6801E; margin:2px 0;">${escapeHtml(b.author)}</div>
                <div style="font-size:0.78rem; color:var(--text-muted); line-height:1.4;">${escapeHtml(b.why)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="prev-content-block tinted">
        <h4 style="font-size:0.88rem; font-weight:900; color:var(--t-dark); margin-bottom:8px;">🔗 Ressources officielles & locales</h4>
        ${t.officialLinks.map(l => {
          const href = safeUrl(l.url);
          return `
            <div style="background:#FFFFFF; border:1px solid var(--t-border); border-radius:12px; padding:9px 12px; margin-bottom:8px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              <div style="flex:1; min-width:180px;">
                <div style="font-size:0.84rem; font-weight:800; color:var(--t-dark);">${escapeHtml(l.label)}</div>
                <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(l.info)}</div>
              </div>
              ${href ? `<a href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer" class="btn-edit" style="text-decoration:none;">Ouvrir ↗</a>` : ""}
            </div>
          `;
        }).join("")}
      </div>

      ${relatedPosts.length ? `
        <div class="prev-content-block">
          <h4 style="font-size:0.88rem; font-weight:900; color:var(--primary-dark); margin-bottom:8px;">📑 Fiches complémentaires de l'équipe AIPE sur ce thème</h4>
          ${relatedPosts.map(p => `
            <div class="event-card-clickable" onclick="openPreventionArticle('${escapeAttr(p.ID)}', false)" style="background:#F7FBFD; border:1px solid var(--border); border-radius:12px; padding:10px 12px; margin-bottom:8px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <strong style="font-size:0.88rem;">${escapeHtml(p.Titre_Fiche)}</strong>
                <span class="badge badge-mat">${escapeHtml(p.Niveau || "Tous niveaux")}</span>
              </div>
              <div style="font-size:0.76rem; color:var(--primary-dark); font-weight:800; margin-top:4px;">📖 Lire la fiche complète →</div>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;
  }

  box.innerHTML = `
    <div class="${escapeAttr(t.universe)}">
      <div class="subpage-topbar">
        <button type="button" class="subpage-back-btn" onclick="closePreventionThemePage()">← Tous les thèmes (6)</button>
        <div class="prev-age-switch">
          <button type="button" class="prev-age-btn ${prevAgeMode === "mat" ? "active" : ""}" onclick="setPreventionAgeMode('mat')">🧸 3-6 ans</button>
          <button type="button" class="prev-age-btn ${prevAgeMode === "elem" ? "active" : ""}" onclick="setPreventionAgeMode('elem')">🎒 6-11 ans</button>
        </div>
      </div>

      <div class="prev-theme-hero">
        <div class="prev-theme-hero-left">
          <div class="prev-theme-hero-ico" aria-hidden="true">${t.icon}</div>
          <div>
            <span style="display:inline-block; background:var(--t-pill); color:var(--t-dark); font-size:0.68rem; font-weight:900; padding:2px 8px; border-radius:999px; margin-bottom:2px;">${escapeHtml(t.badge)}</span>
            <h2 style="font-size:1.22rem; font-weight:900; color:var(--t-dark); line-height:1.18; margin:0;">${escapeHtml(t.title)}</h2>
          </div>
        </div>
        <button type="button" class="btn-wa-share" onclick="sharePreventionThemeOnWhatsApp('${escapeAttr(t.id)}')">📤 Partager</button>
      </div>

      <div class="prev-theme-subtabs">
        <button type="button" class="prev-subtab-btn ${activePrevSubTab === "comprendre" ? "active" : ""}" onclick="setPrevThemeSubTab('comprendre')">📖 Comprendre (Enfant)</button>
        <button type="button" class="prev-subtab-btn ${activePrevSubTab === "parents" ? "active" : ""}" onclick="setPrevThemeSubTab('parents')">💬 En parler (Parents)</button>
        <button type="button" class="prev-subtab-btn ${activePrevSubTab === "activite" ? "active" : ""}" onclick="setPrevThemeSubTab('activite')">🎲 Activité famille</button>
        <button type="button" class="prev-subtab-btn ${activePrevSubTab === "ressources" ? "active" : ""}" onclick="setPrevThemeSubTab('ressources')">📚 Livres & Ressources</button>
      </div>

      ${bodyHtml}
    </div>
  `;
}


// ================= V21 : LES ÉVÈNEMENTS DE L'ANNÉE & ALBUMS PHOTOS =================
let activeAgendaAlbumId = null;
let editEventAlbumPhotos = [];

function parseEventPhotos(ev) {
  if (!ev || !ev.Photos_Drive) return [];
  return String(ev.Photos_Drive)
    .split(/[\n,]+/)
    .map(u => safeUrl(u.trim(), true))
    .filter(Boolean);
}

function isEventOfTheYear(ev) {
  if (!ev) return false;
  const flag = String(ev.Evenement_Annee || "").trim().toLowerCase();
  if (["oui", "yes", "true", "1", "phare"].includes(flag)) return true;
  if (["non", "no", "false", "0"].includes(flag)) return false;
  if (parseEventPhotos(ev).length > 0) return true;
  const title = String(ev.Titre || "").toLowerCase();
  if (
    title.includes("date limite") ||
    title.includes("inscription") ||
    title.includes("annulation") ||
    title.includes("conseil d'école") ||
    title.includes("conseil d’école") ||
    title.includes("commission") ||
    title.includes("réunion") ||
    title.includes("reunion")
  ) {
    return false;
  }
  return Boolean(title.trim());
}

function getYearEventThemeVisual(ev) {
  const t = String(ev && ev.Titre || "").toLowerCase();
  if (t.includes("noël") || t.includes("noel") || t.includes("cadeau")) {
    return { emoji: "🎄", bg: "linear-gradient(135deg, #D9F2EC 0%, #FFE8EC 100%)" };
  }
  if (t.includes("galette") || t.includes("roi")) {
    return { emoji: "👑", bg: "linear-gradient(135deg, #FFF5CC 0%, #FFE4B5 100%)" };
  }
  if (t.includes("crêpe") || t.includes("crepe") || t.includes("gâteau") || t.includes("gateau") || t.includes("goûter") || t.includes("gouter")) {
    return { emoji: "🥞", bg: "linear-gradient(135deg, #FFF0DC 0%, #FFE0B8 100%)" };
  }
  if (t.includes("carnaval")) {
    return { emoji: "🎭", bg: "linear-gradient(135deg, #FCE4EC 0%, #FFF3CD 100%)" };
  }
  if (t.includes("pâques") || t.includes("paques") || t.includes("œuf") || t.includes("oeuf")) {
    return { emoji: "🐰", bg: "linear-gradient(135deg, #E8F6D8 0%, #FFF5CC 100%)" };
  }
  if (t.includes("kermesse") || t.includes("fête") || t.includes("fete") || t.includes("spectacle")) {
    return { emoji: "🎪", bg: "linear-gradient(135deg, #DCF4F8 0%, #FFE4EC 100%)" };
  }
  if (t.includes("éco") || t.includes("eco") || t.includes("nature") || t.includes("ramassage") || t.includes("terre")) {
    return { emoji: "🌱", bg: "linear-gradient(135deg, #E6F6DB 0%, #D9F2EC 100%)" };
  }
  return { emoji: "🎉", bg: "linear-gradient(135deg, #E3F6F9 0%, #FFF3DA 100%)" };
}

function renderYearEventsSection() {
  const box = document.getElementById("agenda-year-events-section");
  if (!box) return;
  const list = getFilteredAgendaEvents()
    .filter(isEventOfTheYear)
    .sort((a, b) => String(a.Date || "").localeCompare(String(b.Date || "")));

  if (!list.length) {
    box.innerHTML = "";
    return;
  }

  box.innerHTML = `
    <div class="year-events-header">
      <div>
        <h3 class="section-title" style="margin:0;">📸 Les évènements de l'année</h3>
        <p class="year-events-sub">Retrouvez les temps forts de l'AIPE et cliquez sur un évènement pour découvrir ses photos souvenirs.</p>
      </div>
      <span class="badge badge-both">${list.length} temps fort${list.length > 1 ? "s" : ""}</span>
    </div>
    <div class="year-events-grid">
      ${list.map(ev => {
        const photos = parseEventPhotos(ev);
        const vis = getYearEventThemeVisual(ev);
        const coverHtml = photos.length
          ? `<img src="${escapeAttr(photos[0])}" alt="${escapeAttr(ev.Titre)}" loading="lazy">`
          : `<span class="year-event-cover-emoji" aria-hidden="true">${vis.emoji}</span>`;
        const photoPill = photos.length
          ? `📸 ${photos.length} photo${photos.length > 1 ? "s" : ""}`
          : `📸 Album à venir`;
        return `
          <article class="year-event-card" onclick="openAgendaEventAlbum('${escapeAttr(ev.ID)}')">
            <div class="year-event-cover" style="background:${vis.bg};">
              ${coverHtml}
              <span class="year-event-date-pill">📆 ${escapeHtml(formatEventDateRange(ev))}</span>
              <span class="year-event-photo-pill">${photoPill}</span>
            </div>
            <div class="year-event-body">
              <div class="year-event-title">${escapeHtml(ev.Titre)}</div>
              <div class="year-event-meta">📍 ${escapeHtml(ev.Lieu || "Ferrières-en-Brie")}</div>
              <div class="year-event-cta">
                <span>${photos.length ? "Voir les photos de l'évènement" : (adminSession ? "Ouvrir & ajouter des photos" : "Découvrir l'évènement")}</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function openAgendaEventAlbum(eventId) {
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  activeAgendaAlbumId = String(raw.ID);
  editEventAlbumPhotos = parseEventPhotos(raw);

  const mainView = document.getElementById("agenda-main-view");
  const albumView = document.getElementById("agenda-event-page");
  if (mainView) mainView.classList.add("hidden");
  if (albumView) albumView.classList.remove("hidden");

  try {
    history.replaceState(null, "", window.location.pathname + window.location.search + "#agenda-event-" + encodeURIComponent(activeAgendaAlbumId));
  } catch (e) {}

  renderAgendaEventAlbumPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeAgendaEventAlbum() {
  activeAgendaAlbumId = null;
  editEventAlbumPhotos = [];
  const mainView = document.getElementById("agenda-main-view");
  const albumView = document.getElementById("agenda-event-page");
  if (albumView) {
    albumView.classList.add("hidden");
    albumView.innerHTML = "";
  }
  if (mainView) mainView.classList.remove("hidden");
  if (String(window.location.hash || "").startsWith("#agenda-event-")) {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {}
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAgendaEventAlbumPage() {
  const box = document.getElementById("agenda-event-page");
  if (!box || !activeAgendaAlbumId) return;
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(activeAgendaAlbumId).trim());
  if (!raw) {
    closeAgendaEventAlbum();
    return;
  }
  const ev = normalizeEventRecord(raw);
  const photos = parseEventPhotos(ev);
  const vis = getYearEventThemeVisual(ev);

  const galleryHtml = photos.length
    ? `
      <div class="card">
        <div class="card-header" style="margin-bottom:4px;">
          <h3 style="color:var(--primary-dark); font-size:1.02rem;">🖼️ Photos de l'évènement (${photos.length})</h3>
          <span style="font-size:0.78rem; color:var(--text-muted);">Touchez une photo pour l'agrandir</span>
        </div>
        <div class="event-album-gallery">
          ${photos.map((url, idx) => `
            <div class="event-album-photo-tile" data-url="${escapeAttr(url)}" data-caption="${escapeAttr(ev.Titre + " — Photo " + (idx + 1))}" onclick="openImageLightboxFromEl(this)">
              <img src="${escapeAttr(url)}" alt="${escapeAttr(ev.Titre + " photo " + (idx + 1))}" loading="lazy">
            </div>
          `).join("")}
        </div>
      </div>
    `
    : `
      <div class="event-album-empty">
        <div style="font-size:2.3rem; margin-bottom:6px;">${vis.emoji} 📸</div>
        <p style="font-weight:700; color:var(--primary-dark); margin-bottom:4px;">Les photos de cet évènement arrivent bientôt !</p>
        <p style="font-size:0.84rem;">L'équipe AIPE publiera ici quelques clichés souvenirs après l'évènement.</p>
      </div>
    `;

  const rpeBoxHtml = adminSession
    ? `
      <div class="card" style="border:2px solid var(--primary); margin-top:14px;">
        <h4 style="color:var(--primary-dark); margin-bottom:8px;">📸 Gérer l'album photos (Espace RPE)</h4>
        <div class="event-album-rpe-rule">
          ⚠️ <strong>Rappel confidentialité AIPE :</strong> ne publiez aucune photo d'enfant reconnaissable sans autorisation parentale explicite (privilégiez les stands, décors, préparations ou vues de dos).
        </div>
        <div class="form-group">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; color:var(--primary-dark);">
            <input type="checkbox" id="event-album-pin-checkbox" ${isEventOfTheYear(ev) ? "checked" : ""}>
            ⭐ Afficher cet évènement dans « Les évènements de l'année »
          </label>
        </div>
        <div class="form-group">
          <label>Ajouter des photos (depuis votre téléphone/PC ou par Ctrl+V)</label>
          <div id="event-album-paste-zone" class="paste-drop-zone" tabindex="0">
            📋 Cliquez ici puis faites <strong>Ctrl+V</strong> pour coller une photo<br>
            <span style="font-size:0.78rem; color:var(--text-muted);">ou sélectionnez une ou plusieurs images :</span><br>
            <input type="file" id="event-album-file-input" accept="image/*" multiple style="margin-top:8px; font-size:0.82rem;" onchange="handleEventAlbumFileSelect(event)">
          </div>
          <div id="event-album-edit-thumbs" class="event-album-edit-thumbs"></div>
        </div>
        <div class="admin-actions">
          <button type="button" id="btn-save-event-album" class="btn-primary" onclick="saveEventAlbumChanges('${escapeAttr(ev.ID)}')">💾 Enregistrer l'album</button>
        </div>
      </div>
    `
    : "";

  box.innerHTML = `
    <div class="prev-detail-topbar" style="margin-bottom:12px;">
      <button type="button" class="btn-back-prev" onclick="closeAgendaEventAlbum()">← Retour à l'agenda</button>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn-ics" onclick="downloadEventIcs('${escapeAttr(ev.ID)}')">📲 .ics</button>
        <button type="button" class="btn-wa-share" onclick="shareEventAlbumOnWhatsApp('${escapeAttr(ev.ID)}')">💬 WhatsApp</button>
        ${adminSession ? `<button type="button" class="btn-edit" onclick="openEventBubble('${escapeAttr(ev.ID)}', true)">✏️ Modifier l'évènement</button>` : ""}
      </div>
    </div>

    <div class="event-album-hero">
      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:8px;">
        <span class="badge badge-both">${vis.emoji} Évènement de l'année</span>
        ${getEcoleBadge(ev.Ecole)}
        ${getEventCountdownBadge(ev, getLocalTodayIso())}
      </div>
      <h2 style="color:var(--primary-dark); font-size:1.28rem; line-height:1.3; margin-bottom:8px;">${escapeHtml(ev.Titre)}</h2>
      <p style="font-size:0.9rem; font-weight:700; color:var(--primary-dark); margin-bottom:8px;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu || "Ferrières-en-Brie")}
      </p>
      ${ev.Description ? `<p style="font-size:0.92rem; line-height:1.55; color:var(--text); white-space:pre-line; margin-bottom:8px;">${escapeHtml(ev.Description)}</p>` : ""}
      ${ev.Modalites ? `
        <p style="font-size:0.84rem; background:rgba(255,255,255,0.85); border:1px solid #CFE8EC; padding:8px 12px; border-radius:10px; color:var(--primary-dark);">
          ℹ️ <strong>Modalités :</strong> ${escapeHtml(ev.Modalites)}
        </p>
      ` : ""}
    </div>

    ${galleryHtml}
    ${rpeBoxHtml}
  `;

  if (adminSession) {
    renderEventAlbumEditThumbs();
    const pasteZone = document.getElementById("event-album-paste-zone");
    if (pasteZone) {
      pasteZone.addEventListener("paste", e => {
        if (!adminSession) return;
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf("image") !== -1) {
            uploadEventAlbumPhotoFile(items[i].getAsFile());
          }
        }
      });
    }
  }
}

function renderEventAlbumEditThumbs() {
  const wrap = document.getElementById("event-album-edit-thumbs");
  if (!wrap) return;
  if (!editEventAlbumPhotos.length) {
    wrap.innerHTML = `<span style="font-size:0.8rem; color:var(--text-muted);">Aucune photo ajoutée pour le moment.</span>`;
    return;
  }
  wrap.innerHTML = editEventAlbumPhotos.map((url, idx) => `
    <div class="event-album-thumb-item">
      <img src="${escapeAttr(url)}" alt="Photo ${idx + 1}">
      <button type="button" class="event-album-thumb-del" title="Retirer cette photo" onclick="removeEventAlbumPhoto(${idx})">×</button>
    </div>
  `).join("");
}

async function removeEventAlbumPhoto(idx) {
  if (!adminSession) return;
  const ok = await confirmDeleteAction(`Photo n°${idx + 1} de l'album de l'évènement`, "Elle sera retirée de l'album dès que vous cliquerez sur « Enregistrer l'album ».");
  if (!ok) return;
  editEventAlbumPhotos.splice(idx, 1);
  renderEventAlbumEditThumbs();
}

function handleEventAlbumFileSelect(e) {
  if (!adminSession) return;
  const files = e.target.files ? Array.from(e.target.files) : [];
  files.forEach(file => uploadEventAlbumPhotoFile(file));
  e.target.value = "";
}

function uploadEventAlbumPhotoFile(file) {
  if (!file || !adminSession) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    showSyncPill("⏳ Optimisation et envoi de la photo...");
    const url = await uploadImageToDriveEndpoint("uploadEventPhoto", file, ev.target.result);
    if (url) {
      editEventAlbumPhotos.push(url);
      renderEventAlbumEditThumbs();
      showSyncPill("✅ Photo ajoutée — pensez à cliquer sur Enregistrer l'album", true);
    } else {
      hideSyncPill();
    }
  };
  reader.readAsDataURL(file);
}

async function saveEventAlbumChanges(eventId) {
  if (!adminSession) return;
  const btn = document.getElementById("btn-save-event-album");
  if (btn && btn.disabled) return;
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  const pinEl = document.getElementById("event-album-pin-checkbox");
  const pinVal = pinEl && pinEl.checked ? "Oui" : "Non";
  const photosCsv = editEventAlbumPhotos.join(",");

  const updatedItem = {
    Titre: ev.Titre,
    Date: ev.Date,
    Date_Fin: ev.Date_Fin || ev.Date,
    Heure: ev.Heure || "",
    Heure_Fin: ev.Heure_Fin || "",
    Ecole: ev.Ecole || "Les deux",
    Lieu: ev.Lieu || "",
    Description: ev.Description || "",
    Modalites: ev.Modalites || "",
    Evenement_Annee: pinVal,
    Photos_Drive: photosCsv
  };

  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement...";
  }

  const prevSnapshot = JSON.parse(JSON.stringify(appData.agenda || []));
  appData.agenda = (appData.agenda || []).map(x => String(x.ID) === String(eventId) ? { ...x, ...updatedItem } : x);
  if (adminDashboardData && adminDashboardData.agenda) {
    adminDashboardData.agenda = adminDashboardData.agenda.map(x => String(x.ID) === String(eventId) ? { ...x, ...updatedItem } : x);
  }
  renderYearEventsSection();
  renderAgendaEventAlbumPage();

  if (!API_URL) {
    showSyncPill("✅ Album enregistré (démo locale)", true);
    return;
  }

  showSyncPill("⏳ Enregistrement de l'album photos...");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "editItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        id: eventId,
        item: updatedItem
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) applyPublicPayload(json.publicData);
      editEventAlbumPhotos = parseEventPhotos(updatedItem);
      renderAgendaEventAlbumPage();
      showSyncPill("✅ Album photos enregistré !", true);
    } else {
      appData.agenda = prevSnapshot;
      renderAll();
      hideSyncPill();
      alert("❌ " + (json.message || "Erreur lors de l'enregistrement de l'album."));
    }
  } catch (err) {
    appData.agenda = prevSnapshot;
    renderAll();
    hideSyncPill();
    alert("❌ Erreur de connexion lors de l'enregistrement de l'album.");
  } finally {
    const curBtn = document.getElementById("btn-save-event-album");
    if (curBtn) {
      curBtn.disabled = false;
      curBtn.textContent = "💾 Enregistrer l'album";
    }
  }
}

function shareEventAlbumOnWhatsApp(eventId) {
  const pool = appData.agenda || [];
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  const photos = parseEventPhotos(ev);
  const url = buildAppShareUrl("#agenda-event-" + encodeURIComponent(ev.ID));
  const msg = `📸 *AIPE Ferrières-en-Brie — ${ev.Titre}*\n📆 ${formatEventDateTimeLine(ev)} • 📍 ${ev.Lieu || "Ferrières-en-Brie"}\n${photos.length ? `Découvrez les ${photos.length} photo(s) de l'évènement sur l'application :` : "Retrouvez l'évènement et son album photos sur l'application :"}\n${url}`;
  window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
}
