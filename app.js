/* ============================================================
   Content Dashboard 2026 — app.js
   Vanilla JS pur : état, rendu, localStorage, navigation
   ============================================================ */

'use strict';

/* ── Données des 6 étapes ────────────────────────────────── */
const STEPS = [
  {
    id: 1,
    title: "Stratégie & niche",
    phase: "Avant de créer",
    icon: "🎯",
    action: "Identifie l'intersection entre tes passions, tes compétences et la demande du public. Choisis une niche précise et défendable.",
    focus: "Niches portantes en 2026 : finance, IA, développement personnel, true crime. Le format sans visage est particulièrement accessible pour démarrer.",
    tools: [
      { name: "TikTok Creative Center", url: "https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/pc/en" },
      { name: "SlideStorm",             url: "https://slidestorm.com" },
      { name: "Google Trends",          url: "https://trends.google.com" }
    ],
    tips: [
      "Valide ta niche avec au moins 10 idées de vidéos avant de commencer",
      "Vérifie que des comptes similaires ont déjà une audience engagée",
      "Ton angle doit être différent, pas forcément unique"
    ]
  },
  {
    id: 2,
    title: "Script & structure narrative",
    phase: "Rédaction",
    icon: "✍️",
    action: "Applique la structure Accroche (Hook) → Maintien (Hold) → Récompense (End). Le hook doit durer moins de 3 secondes et promettre une valeur immédiate.",
    focus: "85% des gens scrollent si les 3 premières secondes ne promettent pas de valeur ou ne suscitent pas une forte curiosité. Rédige le hook en dernier.",
    tools: [
      { name: "ChatGPT",  url: "https://chatgpt.com" },
      { name: "DeepSeek", url: "https://chat.deepseek.com" },
      { name: "vidIQ",    url: "https://vidiq.com" }
    ],
    tips: [
      "Hook < 3 secondes : promesse de valeur ou curiosité forte",
      "Structure : Accroche → Maintien → Récompense",
      "Écris le script à voix haute pour tester le rythme"
    ]
  },
  {
    id: 3,
    title: "Production visuelle & audio",
    phase: "Captation",
    icon: "🎬",
    action: "Pour contenu sans visage : utilise des images d'archives ou des captures d'écran HD. Intègre des musiques tendances dans 70 à 80% de tes contenus.",
    focus: "En 2026, la qualité audio prime sur la perfection de l'image. Une voix-off claire sur une image propre surpasse une vidéo 4K avec mauvais son.",
    tools: [
      { name: "CapCut (voix-off)",        url: "https://www.capcut.com" },
      { name: "Bibliothèque TikTok",      url: "https://www.tiktok.com" },
      { name: "YouTube Audio Library",    url: "https://www.youtube.com/audiolibrary" },
      { name: "Pexels (images libres)",   url: "https://www.pexels.com" }
    ],
    tips: [
      "70-80% de tes vidéos avec musiques tendances = boost algorithmique",
      "Audio d'abord : enregistre la voix-off, puis assemble le visuel",
      "Format vertical 9:16 obligatoire pour TikTok, Reels, Shorts"
    ]
  },
  {
    id: 4,
    title: "Montage & rétention",
    phase: "Post-production",
    icon: "🎞️",
    action: "Change de plan ou d'élément visuel toutes les 2 à 4 secondes. Ajoute des sous-titres automatiques et des pattern interrupts pour réengager l'audience.",
    focus: "85% des vidéos sont regardées sans son. Les sous-titres automatiques sont donc indispensables. Un pattern interrupt est tout changement visuel ou sonore inattendu.",
    tools: [
      { name: "CapCut (montage mobile)",   url: "https://www.capcut.com" },
      { name: "CapCut (sous-titres auto)", url: "https://www.capcut.com" },
      { name: "DaVinci Resolve (PC)",      url: "https://www.blackmagicdesign.com/products/davinciresolve" }
    ],
    tips: [
      "Changement de plan toutes les 2 à 4 secondes maximum",
      "Sous-titres obligatoires : 85% des vues sont sans son",
      "Pattern interrupt : zoom, son, texte animé, changement de fond"
    ]
  },
  {
    id: 5,
    title: "Publication & SEO",
    phase: "Distribution",
    icon: "📢",
    action: "Optimise légendes et titres avec des mots-clés descriptifs que TikTok et YouTube lisent pour indexer ton contenu. Sur YouTube Shorts, vise 15 à 35 secondes.",
    focus: "L'algorithme teste ta vidéo sur une petite audience d'abord. Si le taux de complétion est bon, il l'élargit. Publie aux heures de pointe de ton audience cible.",
    tools: [
      { name: "Buffer (gratuit)",         url: "https://buffer.com" },
      { name: "Metricool (gratuit)",      url: "https://metricool.com" },
      { name: "TikTok Creative Center",   url: "https://ads.tiktok.com/business/creativecenter" }
    ],
    tips: [
      "YouTube Shorts : durée idéale 15 à 35 secondes",
      "Utilise 3 à 5 hashtags pertinents, pas 30 hashtags génériques",
      "Publie de façon consistante : mieux vaut 3 vidéos/semaine régulières que 10 puis rien"
    ]
  },
  {
    id: 6,
    title: "Analyse & engagement",
    phase: "Croissance",
    icon: "📊",
    action: "Réponds aux commentaires dans les premières heures pour envoyer des signaux d'activité à l'algorithme. Analyse les graphiques de rétention pour identifier les décrochages.",
    focus: "La viralité peut être retardée. Une vidéo peut exploser plusieurs semaines après sa publication. Ne supprime jamais une vidéo qui performe mal dans les 48 premières heures.",
    tools: [
      { name: "TikTok Analytics",   url: "https://www.tiktok.com/analytics" },
      { name: "YouTube Studio",     url: "https://studio.youtube.com" },
      { name: "Instagram Insights", url: "https://www.instagram.com" }
    ],
    tips: [
      "Réponds aux commentaires dans les 2 premières heures",
      "Regarde le graphique de rétention : où les gens décrochent ?",
      "Une vidéo peut exploser semaines après sa publication — sois patient"
    ]
  }
];

/* ── Clé localStorage ────────────────────────────────────── */
const STORAGE_KEY = 'content_dashboard_progress';

/* ── État de l'application ───────────────────────────────── */
let state = {
  currentStep: 0,          // index (0-based)
  checkedSteps: [],         // ex: [0, 2] = étapes 1 et 3 cochées
  checkedTips: {},          // ex: { "0": [0, 2], "1": [1] }
  resetDate: null           // timestamp ISO de la dernière réinit
};

/* ── Persistance ─────────────────────────────────────────── */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Fusion sécurisée pour éviter les clés manquantes
      state = { ...state, ...parsed };
    }
  } catch (e) {
    console.warn('Impossible de charger la progression :', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Impossible de sauvegarder la progression :', e);
  }
}

/* ── Calcul de la progression ────────────────────────────── */
function getProgress() {
  return state.checkedSteps.length;
}

/* ── Mise à jour de la barre de progression ──────────────── */
function updateProgress() {
  const done  = getProgress();
  const total = STEPS.length;
  const pct   = (done / total) * 100;

  const fill  = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if (fill)  fill.style.width  = pct + '%';
  if (label) label.textContent = `${done}/${total}`;
}

/* ── Affichage de la date ────────────────────────────────── */
function renderDate() {
  const el = document.getElementById('headerDate');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

/* ── Bandeau date de reset ───────────────────────────────── */
function renderResetInfo() {
  const el = document.getElementById('resetInfo');
  if (!el) return;
  if (state.resetDate) {
    const d = new Date(state.resetDate);
    el.textContent = `Dernière réinitialisation : ${d.toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    })}`;
    el.classList.add('visible');
  } else {
    el.classList.remove('visible');
  }
}

/* ── Sidebar (desktop) ───────────────────────────────────── */
function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;
  nav.innerHTML = '';

  STEPS.forEach((step, i) => {
    const isDone   = state.checkedSteps.includes(i);
    const isActive = state.currentStep === i;

    const btn = document.createElement('button');
    btn.className = [
      'sidebar-item',
      isActive ? 'active' : '',
      isDone   ? 'done'   : ''
    ].filter(Boolean).join(' ');
    btn.setAttribute('aria-label', `Étape ${i + 1} : ${step.title}`);

    btn.innerHTML = `
      <span class="sidebar-num">${isDone ? '' : i + 1}</span>
      <span class="sidebar-label">${step.title}</span>
    `;
    btn.addEventListener('click', () => goToStep(i));
    nav.appendChild(btn);
  });
}

/* ── Bottom tabs (mobile) ────────────────────────────────── */
function renderBottomTabs() {
  const nav = document.getElementById('bottomTabs');
  if (!nav) return;
  nav.innerHTML = '';

  STEPS.forEach((step, i) => {
    const isDone   = state.checkedSteps.includes(i);
    const isActive = state.currentStep === i;

    const btn = document.createElement('button');
    btn.className = [
      'tab-item',
      isActive ? 'active' : '',
      isDone   ? 'done'   : ''
    ].filter(Boolean).join(' ');

    btn.innerHTML = `
      <span class="tab-dot"></span>
      <span>${i + 1}. ${step.title.split(' ')[0]}</span>
    `;
    btn.addEventListener('click', () => goToStep(i));
    nav.appendChild(btn);
  });
}

/* ── Rendu de la carte principale ────────────────────────── */
function renderStep() {
  const card = document.getElementById('stepCard');
  if (!card) return;

  const step     = STEPS[state.currentStep];
  const idx      = state.currentStep;
  const isDone   = state.checkedSteps.includes(idx);
  const tips     = state.checkedTips[idx] || [];

  /* ── Construction du HTML ── */
  const tipsHTML = step.tips.map((tip, ti) => {
    const isChecked = tips.includes(ti);
    return `
      <div class="tip-item ${isChecked ? 'checked' : ''}" data-tip="${ti}">
        <span class="tip-check">${isChecked ? '✓' : ''}</span>
        <span class="tip-text">${escapeHTML(tip)}</span>
      </div>
    `;
  }).join('');

  const toolsHTML = step.tools.map(tool => `
    <a
      class="tool-link"
      href="${tool.url}"
      target="_blank"
      rel="noopener noreferrer"
    >${escapeHTML(tool.name)}</a>
  `).join('');

  card.innerHTML = `
    <div class="step-header">
      <span class="step-icon" aria-hidden="true">${step.icon}</span>
      <div class="step-meta">
        <div class="step-num">Étape ${step.id} / ${STEPS.length}</div>
        <h1 class="step-title">${escapeHTML(step.title)}</h1>
        <span class="step-phase">${escapeHTML(step.phase)}</span>
      </div>
    </div>

    <div class="step-done-wrap ${isDone ? 'done' : ''}" id="stepDoneWrap">
      <span class="step-done-checkbox">${isDone ? '✓' : ''}</span>
      <span class="step-done-label">
        ${isDone ? 'Étape terminée ✓' : 'Marquer cette étape comme terminée'}
      </span>
    </div>

    <div class="section">
      <p class="section-title">⚡ Action</p>
      <div class="section-action">${escapeHTML(step.action)}</div>
    </div>

    <div class="section">
      <p class="section-title">ℹ️ Focus</p>
      <div class="section-focus">${escapeHTML(step.focus)}</div>
    </div>

    <div class="section">
      <p class="section-title">✅ Tips à cocher</p>
      <div class="tips-list" id="tipsList">${tipsHTML}</div>
    </div>

    <div class="section">
      <p class="section-title">🔗 Outils gratuits</p>
      <div class="tools-list">${toolsHTML}</div>
    </div>
  `;

  /* ── Attacher les événements ── */

  // Checkbox principale de l'étape
  document.getElementById('stepDoneWrap').addEventListener('click', () => {
    toggleStep(idx);
  });

  // Checkboxes des tips
  document.querySelectorAll('.tip-item').forEach(el => {
    el.addEventListener('click', () => {
      toggleTip(idx, parseInt(el.dataset.tip, 10));
    });
  });

  /* ── Boutons nav ── */
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  if (btnPrev) btnPrev.disabled = (idx === 0);
  if (btnNext) btnNext.disabled = (idx === STEPS.length - 1);
}

/* ── Cocher / décocher une étape ─────────────────────────── */
function toggleStep(idx) {
  const pos = state.checkedSteps.indexOf(idx);
  if (pos === -1) {
    state.checkedSteps.push(idx);
  } else {
    state.checkedSteps.splice(pos, 1);
  }
  saveState();
  renderAll();
}

/* ── Cocher / décocher un tip ────────────────────────────── */
function toggleTip(stepIdx, tipIdx) {
  if (!state.checkedTips[stepIdx]) {
    state.checkedTips[stepIdx] = [];
  }
  const arr = state.checkedTips[stepIdx];
  const pos = arr.indexOf(tipIdx);
  if (pos === -1) {
    arr.push(tipIdx);
  } else {
    arr.splice(pos, 1);
  }
  saveState();
  // Mise à jour partielle : juste le tip list pour éviter le re-render complet
  refreshTips(stepIdx);
}

/* ── Rafraîchir uniquement la liste des tips (perf) ──────── */
function refreshTips(stepIdx) {
  const step  = STEPS[stepIdx];
  const tips  = state.checkedTips[stepIdx] || [];
  const list  = document.getElementById('tipsList');
  if (!list) return;

  list.innerHTML = step.tips.map((tip, ti) => {
    const isChecked = tips.includes(ti);
    return `
      <div class="tip-item ${isChecked ? 'checked' : ''}" data-tip="${ti}">
        <span class="tip-check">${isChecked ? '✓' : ''}</span>
        <span class="tip-text">${escapeHTML(tip)}</span>
      </div>
    `;
  }).join('');

  // Réattacher les événements
  list.querySelectorAll('.tip-item').forEach(el => {
    el.addEventListener('click', () => {
      toggleTip(stepIdx, parseInt(el.dataset.tip, 10));
    });
  });
}

/* ── Naviguer vers une étape ─────────────────────────────── */
function goToStep(idx) {
  if (idx < 0 || idx >= STEPS.length) return;
  state.currentStep = idx;
  saveState();
  renderAll();
  // Scroll vers le haut sur mobile
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Réinitialiser ───────────────────────────────────────── */
function resetAll() {
  const ok = window.confirm(
    'Nouvelle production ?\n\nCela effacera toute ta progression pour démarrer un nouveau cycle de contenu.'
  );
  if (!ok) return;

  state.checkedSteps = [];
  state.checkedTips  = {};
  state.currentStep  = 0;
  state.resetDate    = new Date().toISOString();

  saveState();
  renderAll();
}

/* ── Rendu complet ───────────────────────────────────────── */
function renderAll() {
  renderStep();
  renderSidebar();
  renderBottomTabs();
  updateProgress();
  renderResetInfo();
}

/* ── Utilitaire : échapper le HTML ───────────────────────── */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ── Raccourcis clavier ──────────────────────────────────── */
document.addEventListener('keydown', e => {
  // Ne pas interférer si l'utilisateur tape dans un input
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'ArrowLeft'  && state.currentStep > 0) {
    goToStep(state.currentStep - 1);
  }
  if (e.key === 'ArrowRight' && state.currentStep < STEPS.length - 1) {
    goToStep(state.currentStep + 1);
  }
});

/* ── Initialisation ──────────────────────────────────────── */
function init() {
  loadState();
  renderDate();
  renderAll();

  // Bouton reset
  const btnReset = document.getElementById('btnReset');
  if (btnReset) btnReset.addEventListener('click', resetAll);

  // Flèches de navigation
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  if (btnPrev) btnPrev.addEventListener('click', () => goToStep(state.currentStep - 1));
  if (btnNext) btnNext.addEventListener('click', () => goToStep(state.currentStep + 1));
}

// Lancement dès que le DOM est prêt
document.addEventListener('DOMContentLoaded', init);
