// Same-domain embed bootstrap exposing window.initDirtTownEmbed() (v1.3.0 + Workshop Mod Garage)
import { bootGame, emitIframeEvent } from './game.js';

const SAVE_KEY = 'dirt-town-web-save-v3';
const GAME_ID = 'dirt-town-flower-hill';

function checkHasSave() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}

window.initDirtTownEmbed = function initDirtTownEmbed() {
  if (window.__DIRT_TOWN_INIT_DONE__) return;
  window.__DIRT_TOWN_INIT_DONE__ = true;

  const params = new URLSearchParams(window.location.search);
  const isLazyAutoload = params.get('autoload') === '0';
  const isWorkshopMode = params.get('mode') === 'workshop';
  const isAutoplay = params.get('autoplay') === '1';

  const btnPlay = document.getElementById('play-btn');
  const btnCont = document.getElementById('continue-btn');
  const loadingStatus = document.getElementById('loading-status');

  function syncButtons() {
    if (!btnPlay || !btnCont) return;
    if (isWorkshopMode) {
      btnCont.style.display = 'none';
      btnPlay.classList.remove('secondary');
      btnPlay.textContent = 'Launch Mod Garage';
      return;
    }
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
  syncButtons();

  let engine = null;
  let started = false;
  let lastCash = 0;
  let lastEarth = 0;

  function syncLeaderboard() {
    try {
      if (!window.GFS || !window.__DIRT_TOWN__ || !window.__DIRT_TOWN__.getState) return;
      const st = window.__DIRT_TOWN__.getState();
      if (!st || !st.playing) return;
      const cash = Math.min(1000000, Math.round(Number(st.money) || 0));
      const earth = Math.min(1000000, Math.round((Number(st.dirtMoved) || 0) + (Number(st.sandHauled) || 0)));
      let dirty = false;
      if (cash >= 25 && cash > lastCash) {
        lastCash = cash;
        dirty = true;
        window.GFS.score(GAME_ID, cash, 'cash').catch(() => {});
      }
      if (earth >= 10 && earth > lastEarth) {
        lastEarth = earth;
        dirty = true;
        window.GFS.score(GAME_ID, earth, 'earth').catch(() => {});
      }
      if (dirty) {
        emitIframeEvent('leaderboard-updated', { cash: lastCash, earth: lastEarth });
      }
    } catch {
      // ignore
    }
  }

  function ensureEngine() {
    if (!engine) {
      engine = bootGame({ autoload: !isLazyAutoload });
      setInterval(syncLeaderboard, 6000);
    }
    return engine;
  }

  function launch(loadSave) {
    if (started) return;
    started = true;
    if (loadingStatus) {
      loadingStatus.style.display = 'block';
      loadingStatus.textContent = 'Starting 3D Valley...';
    }
    if (btnPlay) btnPlay.disabled = true;
    if (btnCont) btnCont.disabled = true;
    const runBoot = () => {
      try {
        const inst = ensureEngine();
        if (loadingStatus) loadingStatus.style.display = 'none';
        inst.startPlay(isWorkshopMode ? false : loadSave);
        setTimeout(syncLeaderboard, 2500);
      } catch (err) {
        started = false;
        if (btnPlay) btnPlay.disabled = false;
        if (btnCont) btnCont.disabled = false;
        if (loadingStatus) loadingStatus.textContent = 'Failed to start WebGL — please refresh.';
        console.error('Dirt Town launch failed:', err);
      }
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => setTimeout(runBoot, 0));
    } else {
      setTimeout(runBoot, 0);
    }
  }

  if (btnPlay) btnPlay.addEventListener('click', () => launch(false));
  if (btnCont) btnCont.addEventListener('click', () => launch(true));

  if (isAutoplay) {
    launch(isWorkshopMode ? false : checkHasSave());
  } else if (isLazyAutoload) {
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
        launch(isWorkshopMode ? false : checkHasSave());
      }
    });
    emitIframeEvent('ready', { autoload: false, webglInitialized: false });
  } else {
    ensureEngine();
  }
};
