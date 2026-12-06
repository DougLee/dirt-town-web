// Dirt Town Web — Lightweight Zero-WebGL Bootstrap Shell (?autoload=0 SEO Click-to-Play)

const SAVE_KEY = 'dirt-town-web-save-v3';
const params = new URLSearchParams(window.location.search);
const isLazyAutoload = params.get('autoload') === '0';

function emitShellEvent(eventName, payload = {}) {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { source: 'dirt-town-web', event: eventName, ...payload },
        '*'
      );
    }
  } catch (_) {
    // ignore
  }
}

function checkHasSave() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}

// Configure Title CTA buttons immediately without loading Three.js
const btnPlay = document.getElementById('play-btn');
const btnCont = document.getElementById('continue-btn');
const loadingStatus = document.getElementById('loading-status');

function syncSaveButtons() {
  if (checkHasSave()) {
    btnCont.style.display = 'inline-block';
    btnPlay.classList.add('secondary');
    btnPlay.textContent = 'New Site';
    btnCont.textContent = 'Continue Save';
  } else {
    btnCont.style.display = 'none';
    btnPlay.classList.remove('secondary');
    btnPlay.textContent = 'Play Flower Hill';
  }
}
syncSaveButtons();

let enginePromise = null;
let started = false;

async function ensureEngine() {
  if (!enginePromise) {
    enginePromise = import('./game.js').then((mod) =>
      mod.bootGame({ autoload: !isLazyAutoload })
    );
  }
  return enginePromise;
}

async function launchGame(loadSave) {
  if (started) return;
  started = true;
  if (isLazyAutoload && loadingStatus) {
    loadingStatus.style.display = 'block';
    btnPlay.disabled = true;
    btnCont.disabled = true;
  }
  try {
    const engine = await ensureEngine();
    if (loadingStatus) loadingStatus.style.display = 'none';
    engine.startPlay(loadSave);
  } catch (err) {
    started = false;
    btnPlay.disabled = false;
    btnCont.disabled = false;
    if (loadingStatus) loadingStatus.textContent = 'Failed to start WebGL — please refresh.';
    console.error('Dirt Town launch failed:', err);
  }
}

btnPlay.addEventListener('click', () => launchGame(false));
btnCont.addEventListener('click', () => launchGame(true));

if (isLazyAutoload) {
  // Zero-WebGL Static Poster Mode: ideal for SEO landing pages & Core Web Vitals (LCP)!
  document.body.classList.add('poster-mode');
  window.__DIRT_TOWN__ = {
    isWebGLInitialized: () => false,
    autoload: false,
    getState: () => ({
      playing: false,
      webglInitialized: false,
      autoload: false,
      hasSave: checkHasSave(),
    }),
  };

  window.addEventListener('keydown', (e) => {
    if (!started && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      launchGame(checkHasSave());
    }
  });

  emitShellEvent('ready', { autoload: false, webglInitialized: false });
} else {
  // Standard live 3D orbiting background behind title card
  ensureEngine();
}
