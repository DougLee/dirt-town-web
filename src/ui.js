import * as THREE from 'three';
import {
  WORLD_SIZE,
  GRID_RES,
  MAT_INFO,
  LANDMARKS,
  CAMPAIGN_STAGES,
  SHOP_ITEMS,
  STUNT_RINGS,
  WATER_LEVEL,
  WORKSHOP_ATTACHMENTS,
  WORKSHOP_PAINTS,
  WORKSHOP_PRESETS,
  buildModToml,
  getContractProgress,
} from './constants.js';

export class HudUI {
  constructor(handlers) {
    this.handlers = handlers;
    this.activeTab = 'jobs';
    this.collapsed = false;
    this.touchEnabled = false;
    this.isMobileHud = false;
    this.joyPointerId = null;
    this.fullMapOpen = false;
    this.garageOpen = false;
    this._lastGarageSig = '';
    this._lastMcStructSig = '';
    this._mcFrame = 0;
    this._mcSpeedEl = null;
    this._mcValEl = null;
    this._mcBoostEl = null;
    this._fullMapVehicleHits = [];

    // 3D-projected floating popups
    this.floatingPopups = [];
    this._projVec = new THREE.Vector3();

    this.elTitle = document.getElementById('title-overlay');
    this.elHud = document.getElementById('hud');
    this.elFleetBar = document.getElementById('fleet-bar');
    this.elMcHeader = document.getElementById('mc-header');
    this.elMcBody = document.getElementById('mc-body');
    this.elJobsBody = document.getElementById('jc-jobs-body');
    this.elShopBody = document.getElementById('jc-shop-body');
    this.elProgressLabel = document.getElementById('jc-progress-label');
    this.elEarned = document.getElementById('jc-earned');
    this.elPrompt = document.getElementById('context-prompt');
    this.elToasts = document.getElementById('toast-stack');
    this.elFloatingPopups = document.getElementById('floating-popups');

    this.elGbStage = document.getElementById('gb-stage');
    this.elGbDist = document.getElementById('gb-dist');
    this.elGbText = document.getElementById('gb-text');
    this.elGbSwitch = document.getElementById('gb-switch-btn');

    this.elCoachPill = document.getElementById('coach-pill');
    this.elCoachText = document.getElementById('coach-text');

    this.elTouchActions = document.getElementById('touch-actions');
    this.elJoyZone = document.getElementById('joystick-zone');
    this.elJoyKnob = document.getElementById('joystick-knob');
    this.elHelpModal = document.getElementById('help-modal');
    this.elFullMapModal = document.getElementById('fullmap-modal');
    this.elFullMapCanvas = document.getElementById('fullmap-canvas');
    this.fullMapCtx = this.elFullMapCanvas.getContext('2d');

    this.minimapCanvas = document.getElementById('minimap');
    this.minimapCtx = this.minimapCanvas.getContext('2d');
    this.minimapFrame = 0;

    this._bindStaticControls();
    this._ensureGarageUI();
    this._bindVirtualJoystick();
    this._detectTouchAutoEnable();
    this._setupMobileHud();
    this._initHelpContent();
  }

  setSaveAvailable(hasSave) {
    const btnCont = document.getElementById('continue-btn');
    const btnPlay = document.getElementById('play-btn');
    if (hasSave) {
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

  _initHelpContent() {
    document.getElementById('help-title').textContent = 'How to Play Dirt Town';
    document.getElementById('help-content').innerHTML = `
      <div><b>1. Follow the Waypoint:</b> Watch the <b>top-center step banner</b>, the 3D <b>floating directional arrow</b> above your machine, and the pulsing <b>golden sky beam</b>! Click any stage in the right card to track it.</div>
      <div><b>2. Bulldozer &amp; Road Compactor:</b> Hold <b>[Q]</b> to lower blade and drive forward to grade roads, dig drainage channels &amp; fell pine trees. Press <b>[J]</b> for Auto-Level, gear <b>[1-2]</b> for boulder pushing, or buy the <b>Road Compactor ($450)</b> and press <b>[K]</b> to pave high-grip dark packed roads!</div>
      <div><b>3. Hauling &amp; Auto Sand Conveyor:</b> Load the <b>Hauler</b> with the <b>Loader</b> (<b>[R]</b> scoop, <b>[T]</b> dump), hold <b>[G]</b> at a pit, OR buy the <b>Auto Sand Conveyor ($700)</b> in Shop to auto-load Haulers parked under its Sand Pit chute at 2× speed! Tip in <b>SAND BAY</b> with <b>[R]</b>.</div>
      <div><b>4. Mire Swamp Drainage (Stage 7):</b> Cut a west drainage trench from SE <b>Mire Swamp</b> through the berm toward the river. The murky bog drains dynamically, exposing a rich <b>Sunken Azurite &amp; Gold Deposit</b>!</div>
      <div><b>5. Camera Modes &amp; Tactical Map:</b> Press <b>[C]</b> to cycle <b>Chase</b>, <b>Cab</b> (1st-person operator view), and <b>Overhead</b> construction view. Press <b>[M]</b> or click the minimap to open the <b>Full Tactical Map</b> — click any unlocked vehicle icon to switch into it instantly!</div>
    `;
  }

  _bindStaticControls() {
    document.getElementById('btn-camera').addEventListener('click', () => {
      const mode = this.handlers.onCycleCamera();
      this.updateCameraButton(mode);
    });

    const openMap = () => this.handlers.onToggleFullMap();
    document.getElementById('minimap-wrap').addEventListener('click', openMap);
    document.getElementById('btn-map').addEventListener('click', openMap);
    document.getElementById('fullmap-close').addEventListener('click', () => this.toggleFullMap(false));
    this.elFullMapModal.addEventListener('click', (e) => {
      if (e.target === this.elFullMapModal) this.toggleFullMap(false);
    });

    // Clickable vehicle icons on Full Tactical Map
    this.elFullMapCanvas.addEventListener('click', (e) => {
      const rect = this.elFullMapCanvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * this.elFullMapCanvas.width;
      const sy = ((e.clientY - rect.top) / rect.height) * this.elFullMapCanvas.height;
      let best = null;
      let bestDist = 28;
      for (const hit of this._fullMapVehicleHits) {
        const d = Math.hypot(sx - hit.px, sy - hit.py);
        if (d < bestDist) {
          bestDist = d;
          best = hit;
        }
      }
      if (best) {
        this.handlers.onSelectVehicle(best.id);
        this.toggleFullMap(false);
        this.toast(`Switched to ${best.label}`);
      }
    });

    document.getElementById('btn-help').addEventListener('click', () => {
      this.elHelpModal.classList.add('open');
    });
    document.getElementById('help-close').addEventListener('click', () => {
      this.elHelpModal.classList.remove('open');
    });
    this.elHelpModal.addEventListener('click', (e) => {
      if (e.target === this.elHelpModal) this.elHelpModal.classList.remove('open');
    });

    document.getElementById('coach-close').addEventListener('click', () => {
      this.handlers.onDismissCoach?.();
    });

    document.getElementById('rotate-tip-close').addEventListener('click', () => {
      document.getElementById('rotate-tip').classList.add('dismissed');
    });

    document.getElementById('btn-save').addEventListener('click', () => this.handlers.onManualSave());

    const btnWeather = document.getElementById('btn-weather');
    btnWeather.addEventListener('click', () => {
      const w = this.handlers.onCycleWeather();
      this.updateWeatherButton(w);
    });

    const btnTouch = document.getElementById('btn-touch');
    btnTouch.addEventListener('click', () => {
      this.setTouchEnabled(!this.touchEnabled);
    });

    const btnMute = document.getElementById('btn-mute');
    btnMute.addEventListener('click', () => {
      const muted = this.handlers.onToggleMute();
      btnMute.textContent = muted ? 'Muted' : 'Audio';
    });

    document.getElementById('btn-reset-veh').addEventListener('click', () => this.handlers.onResetVehicle());
    document.getElementById('btn-reset-site').addEventListener('click', () => this.handlers.onResetSite());

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      const container = document.getElementById('game-container');
      if (!document.fullscreenElement) container.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    const tabJobs = document.getElementById('tab-jobs');
    const tabShop = document.getElementById('tab-shop');
    const tabCollapse = document.getElementById('tab-collapse');
    const jcFooter = document.querySelector('#job-card .jc-footer');

    tabJobs.addEventListener('click', () => {
      this.activeTab = 'jobs';
      this.collapsed = false;
      tabCollapse.textContent = '–';
      this._syncCardTabs();
    });
    tabShop.addEventListener('click', () => {
      this.activeTab = 'shop';
      this.collapsed = false;
      tabCollapse.textContent = '–';
      this._syncCardTabs();
    });
    tabCollapse.addEventListener('click', () => {
      this.collapsed = !this.collapsed;
      tabCollapse.textContent = this.collapsed ? '+' : '–';
      this._syncCardTabs();
    });
    if (jcFooter) {
      jcFooter.addEventListener('click', () => {
        if (!this.isMobileHud) return;
        this.collapsed = !this.collapsed;
        tabCollapse.textContent = this.collapsed ? '+' : '–';
        this._syncCardTabs();
      });
    }
  }

  updateCameraButton(mode) {
    const btn = document.getElementById('btn-camera');
    if (!btn) return;
    if (this.isMobileHud) {
      btn.textContent = mode === 'cab' ? 'Cab' : mode === 'overhead' ? 'Over' : 'Cam';
    } else {
      btn.textContent = mode === 'cab' ? 'Cam: Cab' : mode === 'overhead' ? 'Cam: Over' : 'Cam: Chase';
    }
    btn.classList.toggle('active-toggle', mode !== 'chase');
  }

  updateWeatherButton(w) {
    const btn = document.getElementById('btn-weather');
    btn.textContent = w === 'sunny' ? 'Sun' : w === 'sunset' ? 'Sunset' : 'Rain';
  }

  toggleFullMap(force) {
    this.fullMapOpen = typeof force === 'boolean' ? force : !this.fullMapOpen;
    this.elFullMapModal.classList.toggle('open', this.fullMapOpen);
    document.getElementById('btn-map')?.classList.toggle('active-toggle', this.fullMapOpen);
    return this.fullMapOpen;
  }

  _ensureGarageUI() {
    const utilGrid = document.querySelector('.util-grid');
    if (utilGrid && !document.getElementById('btn-garage')) {
      const btn = document.createElement('button');
      btn.className = 'util-btn util-garage';
      btn.id = 'btn-garage';
      btn.title = 'Workshop Mod Garage [U]';
      btn.textContent = 'Mods [U]';
      utilGrid.insertBefore(btn, utilGrid.firstChild);
    }
    const btnGarage = document.getElementById('btn-garage');
    if (btnGarage && !btnGarage.dataset.bound) {
      btnGarage.dataset.bound = '1';
      btnGarage.addEventListener('click', () => this.handlers.onToggleGarage?.());
    }

    let modal = document.getElementById('garage-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'garage-modal';
      modal.className = 'hud-interactive';
      modal.innerHTML = `
        <div class="garage-card">
          <div class="garage-head">
            <div>
              <h2>WORKSHOP MOD GARAGE</h2>
              <p class="garage-sub">Swap [bracket] tools, paint &amp; tuning live in 3D</p>
            </div>
            <button class="util-btn" id="garage-close" type="button">Drive [U] ✕</button>
          </div>
          <div class="garage-body" id="garage-body"></div>
        </div>
      `;
      const rootEl = document.getElementById('game-container') || document.body;
      rootEl.appendChild(modal);
    }
    this.elGarageModal = modal;
    this.elGarageBody = document.getElementById('garage-body');
    const closeBtn = document.getElementById('garage-close');
    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = '1';
      closeBtn.addEventListener('click', () => this.toggleGarage(false));
    }
  }

  toggleGarage(force) {
    this.garageOpen = typeof force === 'boolean' ? force : !this.garageOpen;
    if (this.elGarageModal) {
      this.elGarageModal.classList.toggle('open', this.garageOpen);
    }
    document.getElementById('btn-garage')?.classList.toggle('active-toggle', this.garageOpen);
    if (this.garageOpen) {
      this._lastGarageSig = '';
      this.handlers.onGarageOpened?.();
    }
    return this.garageOpen;
  }

  renderGarage(activeVehicle, fleet) {
    if (!this.garageOpen || !this.elGarageBody || !activeVehicle) return;
    const mod = activeVehicle.modConfig || {
      paint: null,
      attachment: 'bucket',
      torque: 1.0,
      wheelScale: 1.0,
      capacityMult: 1.0,
    };
    const sig = `${activeVehicle.id}|${mod.paint || 'stock'}|${mod.attachment}|${mod.torque}|${mod.wheelScale}|${mod.capacityMult}`;
    if (this._lastGarageSig === sig) return;
    this._lastGarageSig = sig;

    const vehicles = fleet.filter((v) => v.type !== 'onfoot');
    const supportsBracket = activeVehicle.type !== 'dirtbike' && activeVehicle.type !== 'onfoot';
    const curAttachObj = WORKSHOP_ATTACHMENTS.find((a) => a.id === mod.attachment) || WORKSHOP_ATTACHMENTS[0];
    const toml = buildModToml(activeVehicle.id, activeVehicle.label, mod);

    const presetsHtml = WORKSHOP_PRESETS.map(
      (p) => `
        <button type="button" class="g-preset" data-preset="${p.id}">
          <span class="g-preset-name">${p.name}</span>
          <span class="g-preset-tag">${p.tag}</span>
        </button>`
    ).join('');

    const vehHtml = vehicles
      .map(
        (v) => `
          <button type="button" class="g-chip ${v === activeVehicle ? 'active' : ''}" data-g-veh="${v.id}">
            ${v.label}
          </button>`
      )
      .join('');

    const attachHtml = supportsBracket
      ? WORKSHOP_ATTACHMENTS.map(
          (a) => `
            <button type="button" class="g-chip ${mod.attachment === a.id ? 'active' : ''}" data-g-att="${a.id}">
              ${a.short}
            </button>`
        ).join('')
      : '<span class="g-note">Dirt Bike uses compact stunt chassis — pick Dozer, Loader, Pickup, Hauler, or Excavator to mount [bracket] attachments.</span>';

    const paintHtml = WORKSHOP_PAINTS.map(
      (p) => `
        <button type="button" class="g-swatch ${(mod.paint || null) === p.hex ? 'active' : ''}" data-g-paint="${p.hex || ''}" title="${p.name}" style="background:${p.swatch};"></button>`
    ).join('');

    this.elGarageBody.innerHTML = `
      <div class="g-section">
        <div class="g-label">One-Click Workshop Presets</div>
        <div class="g-preset-grid">${presetsHtml}</div>
      </div>

      <div class="g-section">
        <div class="g-label">Active Machine (Drag 3D Canvas to Orbit)</div>
        <div class="g-chip-row">${vehHtml}</div>
      </div>

      <div class="g-section">
        <div class="g-label">Pin-On [bracket] Attachment</div>
        <div class="g-chip-row">${attachHtml}</div>
        ${supportsBracket ? `<div class="g-note">${curAttachObj.desc}</div>` : ''}
      </div>

      <div class="g-section">
        <div class="g-label">Livery Paint</div>
        <div class="g-swatch-row">${paintHtml}</div>
      </div>

      <div class="g-section g-sliders">
        <label class="g-slider-row">
          <span>Engine Torque &amp; Speed</span>
          <strong id="g-val-torque">${mod.torque.toFixed(2)}x</strong>
          <input type="range" id="g-sl-torque" min="1.0" max="2.5" step="0.05" value="${mod.torque}" />
        </label>
        <label class="g-slider-row">
          <span>Wheels &amp; Suspension Lift</span>
          <strong id="g-val-wheels">${mod.wheelScale.toFixed(2)}x</strong>
          <input type="range" id="g-sl-wheels" min="1.0" max="1.6" step="0.05" value="${mod.wheelScale}" />
        </label>
        <label class="g-slider-row">
          <span>Bucket / Bed Capacity</span>
          <strong id="g-val-cap">${mod.capacityMult.toFixed(1)}x${activeVehicle.maxLoadTonnes > 0 ? ` (${activeVehicle.maxLoadTonnes}t)` : ''}</strong>
          <input type="range" id="g-sl-cap" min="1.0" max="3.0" step="0.1" value="${mod.capacityMult}" />
        </label>
      </div>

      <details class="g-toml-wrap">
        <summary>Inspect Steam Workshop <code>mod.toml</code></summary>
        <pre class="g-toml">${toml.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>
      </details>

      <div class="g-actions">
        <button type="button" class="g-btn primary" id="g-btn-share">Copy Build Link</button>
        <button type="button" class="g-btn" id="g-btn-reset">Reset Stock</button>
        <button type="button" class="g-btn dark" id="g-btn-drive">Drive &amp; Test</button>
      </div>
    `;

    this.elGarageBody.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => this.handlers.onApplyModPreset?.(btn.dataset.preset));
    });
    this.elGarageBody.querySelectorAll('[data-g-veh]').forEach((btn) => {
      btn.addEventListener('click', () => this.handlers.onGarageSelectVehicle?.(btn.dataset.gVeh));
    });
    this.elGarageBody.querySelectorAll('[data-g-att]').forEach((btn) => {
      btn.addEventListener('click', () =>
        this.handlers.onUpdateModConfig?.({ ...activeVehicle.modConfig, attachment: btn.dataset.gAtt })
      );
    });
    this.elGarageBody.querySelectorAll('[data-g-paint]').forEach((btn) => {
      btn.addEventListener('click', () =>
        this.handlers.onUpdateModConfig?.({ ...activeVehicle.modConfig, paint: btn.dataset.gPaint || null })
      );
    });

    const slTorque = document.getElementById('g-sl-torque');
    const slWheels = document.getElementById('g-sl-wheels');
    const slCap = document.getElementById('g-sl-cap');
    const bindSlider = (el, key) => {
      if (!el) return;
      el.addEventListener('input', () => {
        this.handlers.onUpdateModConfig?.({ ...activeVehicle.modConfig, [key]: Number(el.value) }, true);
        this.syncGarageLiveReadout(activeVehicle);
      });
      el.addEventListener('change', () => {
        this.handlers.onUpdateModConfig?.({ ...activeVehicle.modConfig, [key]: Number(el.value) }, false);
        this.syncGarageLiveReadout(activeVehicle);
      });
    };
    bindSlider(slTorque, 'torque');
    bindSlider(slWheels, 'wheelScale');
    bindSlider(slCap, 'capacityMult');

    document.getElementById('g-btn-share')?.addEventListener('click', () => this.handlers.onCopyModLink?.());
    document.getElementById('g-btn-reset')?.addEventListener('click', () => this.handlers.onResetVehicleMod?.());
    document.getElementById('g-btn-drive')?.addEventListener('click', () => this.toggleGarage(false));
  }

  syncGarageLiveReadout(activeVehicle) {
    if (!activeVehicle || !this.elGarageBody) return;
    const mod = activeVehicle.modConfig;
    const vt = document.getElementById('g-val-torque');
    const vw = document.getElementById('g-val-wheels');
    const vc = document.getElementById('g-val-cap');
    const pre = this.elGarageBody.querySelector('.g-toml');
    if (vt) vt.textContent = `${mod.torque.toFixed(2)}x`;
    if (vw) vw.textContent = `${mod.wheelScale.toFixed(2)}x`;
    if (vc) vc.textContent = `${mod.capacityMult.toFixed(1)}x${activeVehicle.maxLoadTonnes > 0 ? ` (${activeVehicle.maxLoadTonnes}t)` : ''}`;
    if (pre) pre.textContent = buildModToml(activeVehicle.id, activeVehicle.label, mod);
    this._lastGarageSig = `${activeVehicle.id}|${mod.paint || 'stock'}|${mod.attachment}|${mod.torque}|${mod.wheelScale}|${mod.capacityMult}`;
  }

  updateCoach(step) {
    if (step < 0) {
      this.elCoachPill.classList.remove('show', 'done');
      return;
    }
    this.elCoachPill.classList.add('show');
    if (step === 0) {
      this.elCoachPill.classList.remove('done');
      this.elCoachText.textContent = this.touchEnabled
        ? 'Step 1: Hold [Blade ▼] to lower Dozer blade'
        : 'Step 1: Hold [Q] to lower Dozer blade';
    } else if (step === 1) {
      this.elCoachPill.classList.remove('done');
      this.elCoachText.textContent = this.touchEnabled
        ? 'Now push the Joystick forward to push dirt & fell pine trees!'
        : 'Now hold [W] to push dirt & fell pine trees!';
    } else if (step === 2) {
      this.elCoachPill.classList.add('done');
      this.elCoachText.textContent = 'Awesome! Follow the golden sky beam to complete Stage 1';
    }
  }

  spawnFloatingPopup(text, worldPos, kind = 'money') {
    const el = document.createElement('div');
    el.className = `float-pop ${kind}`;
    el.textContent = text;
    this.elFloatingPopups.appendChild(el);
    this.floatingPopups.push({
      el,
      worldPos: worldPos.clone().add(new THREE.Vector3(0, 2.8, 0)),
      age: 0,
      maxAge: 1.5,
    });
    if (this.floatingPopups.length > 18) {
      const oldest = this.floatingPopups.shift();
      oldest.el.remove();
    }
  }

  updateFloatingPopups(dt, camera, w, h) {
    for (let i = this.floatingPopups.length - 1; i >= 0; i--) {
      const p = this.floatingPopups[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.el.remove();
        this.floatingPopups.splice(i, 1);
        continue;
      }
      this._projVec.copy(p.worldPos);
      this._projVec.y += p.age * 2.4;
      this._projVec.project(camera);
      if (this._projVec.z > 1) {
        p.el.style.opacity = '0';
        continue;
      }
      const sx = (this._projVec.x * 0.5 + 0.5) * w;
      const sy = (-this._projVec.y * 0.5 + 0.5) * h;
      const fade = p.age > p.maxAge * 0.65 ? Math.max(0, 1 - (p.age - p.maxAge * 0.65) / (p.maxAge * 0.35)) : 1;
      const scale = p.age < 0.16 ? 0.78 + (p.age / 0.16) * 0.28 : 1.0;
      p.el.style.opacity = fade.toFixed(2);
      p.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    }
  }

  _detectTouchAutoEnable() {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isCoarse && window.innerWidth <= 1024) {
      this.setTouchEnabled(true);
    }
    window.addEventListener('touchstart', () => {
      if (!this.touchEnabled) this.setTouchEnabled(true);
    }, { once: true, passive: true });
  }

  _setupMobileHud() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('immersive') === '1') {
      document.body.classList.add('is-immersive');
    }

    const utilGrid = document.querySelector('.util-grid');
    if (utilGrid && !document.getElementById('btn-more-tools')) {
      const moreBtn = document.createElement('button');
      moreBtn.className = 'util-btn util-more';
      moreBtn.id = 'btn-more-tools';
      moreBtn.type = 'button';
      moreBtn.title = 'More Tools';
      moreBtn.textContent = '⚙';
      const btnMap = document.getElementById('btn-map');
      if (btnMap && btnMap.nextSibling) {
        utilGrid.insertBefore(moreBtn, btnMap.nextSibling);
      } else {
        utilGrid.appendChild(moreBtn);
      }
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = utilGrid.classList.toggle('more-open');
        moreBtn.classList.toggle('active-toggle', open);
        moreBtn.textContent = open ? '✕' : '⚙';
      });
      utilGrid.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b && b.id !== 'btn-more-tools' && utilGrid.classList.contains('more-open')) {
          utilGrid.classList.remove('more-open');
          moreBtn.classList.remove('active-toggle');
          moreBtn.textContent = '⚙';
        }
      });
    }

    const syncCompact = (isInit) => {
      const isCoarse = window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
      const compact = (isCoarse && window.innerWidth <= 1024) || window.innerWidth <= 820 || window.innerHeight <= 500;
      this.isMobileHud = compact;
      document.body.classList.toggle('mobile-hud', compact);
      const btnGarage = document.getElementById('btn-garage');
      const btnCam = document.getElementById('btn-camera');
      if (btnGarage) btnGarage.textContent = compact ? 'Mods' : 'Mods [U]';
      if (btnCam) {
        const cur = (btnCam.textContent || '').toLowerCase();
        if (compact) btnCam.textContent = cur.includes('cab') ? 'Cab' : cur.includes('over') ? 'Over' : 'Cam';
        else btnCam.textContent = cur.includes('cab') ? 'Cam: Cab' : cur.includes('over') ? 'Cam: Over' : 'Cam: Chase';
      }
      if (isInit && compact) {
        this.collapsed = true;
        const tabCollapse = document.getElementById('tab-collapse');
        if (tabCollapse) tabCollapse.textContent = '+';
        this._syncCardTabs();
        if (isCoarse) this.setTouchEnabled(true);
      }
    };
    syncCompact(true);
    window.addEventListener('resize', () => syncCompact(false), { passive: true });
  }

  setTouchEnabled(on) {
    this.touchEnabled = on;
    document.body.classList.toggle('touch-active', on);
    const btn = document.getElementById('btn-touch');
    btn.classList.toggle('active-toggle', on);
  }

  _bindVirtualJoystick() {
    const zone = this.elJoyZone;
    const knob = this.elJoyKnob;
    const maxR = 50;

    const updateStick = (clientX, clientY) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      const throttle = -dy / maxR;
      const steer = -dx / maxR;
      this.handlers.onJoystick(throttle, steer);
    };

    const resetStick = () => {
      this.joyPointerId = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.handlers.onJoystick(0, 0);
    };

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.joyPointerId = e.pointerId;
      zone.setPointerCapture?.(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      e.stopPropagation();
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointerup', (e) => {
      if (e.pointerId === this.joyPointerId) resetStick();
    });
    zone.addEventListener('pointercancel', (e) => {
      if (e.pointerId === this.joyPointerId) resetStick();
    });
  }

  renderTouchActions(v) {
    const modAtt = v.modConfig?.attachment || 'bucket';
    const sig = `${v.type}:${v.compactorOwned ? 1 : 0}:${v.compactorActive ? 1 : 0}:${modAtt}`;
    if (this._lastTouchSig === sig) return;
    this._lastTouchSig = sig;

    let buttons = [];
    if (v.type === 'dozer') {
      buttons = [
        { label: 'Blade ▲', hold: 'toolUp' },
        { label: 'Blade ▼', hold: 'toolDown', primary: true },
        modAtt === 'jib'
          ? { label: 'Scoop', hold: 'actionPrimary', primary: true }
          : { label: 'Auto-Lvl', click: 'autolevel' },
        modAtt === 'jib'
          ? { label: 'Dump', hold: 'actionSecondary' }
          : v.compactorOwned
          ? { label: v.compactorActive ? 'Roller ON' : 'Roller', click: 'compactor', primary: v.compactorActive }
          : { label: 'Gear +', click: 'nextRange' },
        { label: 'Boost', hold: 'boost' },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    } else if (v.type === 'loader') {
      buttons = [
        { label: 'Boom ▲', hold: 'toolUp' },
        { label: 'Boom ▼', hold: 'toolDown' },
        { label: 'Scoop', hold: 'actionPrimary', primary: true },
        { label: 'Dump', hold: 'actionSecondary', primary: true },
        v.compactorOwned
          ? { label: v.compactorActive ? 'Roller ON' : 'Roller', click: 'compactor', primary: v.compactorActive }
          : { label: 'Gear +', click: 'nextRange' },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    } else if (v.type === 'hauler') {
      buttons = [
        { label: 'Tip Bed', hold: 'actionPrimary', primary: true },
        { label: 'Pit Load', hold: 'quickLoad', primary: true },
        { label: 'Boost', hold: 'boost' },
        { label: 'Gear +', click: 'nextRange' },
        { label: 'Brake', click: 'brake' },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    } else if (v.type === 'excavator') {
      buttons = [
        { label: 'Swing ◀', hold: 'turretLeft' },
        { label: 'Swing ▶', hold: 'turretRight' },
        { label: 'Dig', hold: 'actionPrimary', primary: true },
        { label: 'Dump', hold: 'actionSecondary', primary: true },
        { label: 'Boom ▲', hold: 'toolUp' },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    } else if (v.type === 'pickup' || v.type === 'dirtbike') {
      buttons = [
        { label: 'Turbo', hold: 'boost', primary: true },
        modAtt === 'jib'
          ? { label: 'Scoop', hold: 'actionPrimary', primary: true }
          : { label: 'Gear +', click: 'nextRange' },
        modAtt === 'jib'
          ? { label: 'Dump', hold: 'actionSecondary' }
          : { label: 'Brake', click: 'brake' },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    } else {
      buttons = [
        { label: 'Enter', click: 'enterExit', primary: true },
        { label: '⇄ Next', click: 'cycleVehicle' },
      ];
    }

    this.elTouchActions.innerHTML = '';
    for (const b of buttons) {
      const el = document.createElement('button');
      el.className = 't-btn' + (b.primary ? ' primary' : '');
      el.textContent = b.label;
      if (b.hold) {
        const down = (e) => {
          e.preventDefault();
          e.stopPropagation();
          el.classList.add('pressed');
          this.handlers.onTouchHold(b.hold, true);
        };
        const up = (e) => {
          e.preventDefault();
          el.classList.remove('pressed');
          this.handlers.onTouchHold(b.hold, false);
        };
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
        el.addEventListener('pointerleave', up);
      } else if (b.click) {
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.handlers.onMachineAction(b.click);
        });
      }
      this.elTouchActions.appendChild(el);
    }
  }

  _syncCardTabs() {
    const tabJobs = document.getElementById('tab-jobs');
    const tabShop = document.getElementById('tab-shop');
    const jobCard = document.getElementById('job-card');
    if (jobCard) jobCard.classList.toggle('is-collapsed', this.collapsed);
    tabJobs.classList.toggle('active', this.activeTab === 'jobs' && !this.collapsed);
    tabShop.classList.toggle('active', this.activeTab === 'shop' && !this.collapsed);
    this.elJobsBody.style.display = !this.collapsed && this.activeTab === 'jobs' ? 'flex' : 'none';
    this.elShopBody.style.display = !this.collapsed && this.activeTab === 'shop' ? 'flex' : 'none';
  }

  hideTitle() {
    this.elTitle.classList.add('hidden');
    this.elHud.classList.remove('hidden');
  }

  toast(message, kind = 'info') {
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = message;
    this.elToasts.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = 'opacity 0.3s';
      setTimeout(() => div.remove(), 320);
    }, 3200);
  }

  setPrompt(text) {
    if (!text) this.elPrompt.classList.remove('show');
    else {
      this.elPrompt.textContent = text;
      this.elPrompt.classList.add('show');
    }
  }

  renderGuideBanner(stage, step, distMeters, activeVehicle, fleet, activeContract = null, contractProg = null) {
    if (!stage || !step) {
      if (activeContract && contractProg) {
        this.elGbStage.textContent = `ENDLESS CONTRACT · ${activeContract.title} (+$${activeContract.reward})`;
        this.elGbDist.textContent = `${Math.round(distMeters)}m →`;
        this.elGbText.textContent = `${activeContract.desc} (${contractProg.current.toFixed(1)} / ${contractProg.target} ${activeContract.unit})`;
        const hintVeh = activeContract.vehicleHint ? fleet.find((v) => v.id === activeContract.vehicleHint) : null;
        if (hintVeh && hintVeh.unlocked && (hintVeh.discovered || hintVeh.type !== 'pickup') && activeVehicle !== hintVeh) {
          this.elGbSwitch.style.display = 'inline-block';
          this.elGbSwitch.textContent = `Switch to ${hintVeh.label}`;
          this.elGbSwitch.onclick = () => this.handlers.onSelectVehicle(hintVeh.id);
        } else {
          this.elGbSwitch.style.display = 'none';
        }
        return;
      }

      this.elGbStage.textContent = 'ALL 7 STAGES COMPLETE · SANDBOX MODE';
      this.elGbDist.textContent = '★ 100%';
      this.elGbText.textContent = 'Master of Flower Hill! Complete endless contracts, pave roads, or beat your jump record!';
      this.elGbSwitch.style.display = 'none';
      return;
    }

    this.elGbStage.textContent = `STAGE ${stage.num} · ${stage.title}`;
    this.elGbDist.textContent = `${Math.round(distMeters)}m →`;
    this.elGbText.textContent = step.text;

    const hintVeh = step.vehicleHint ? fleet.find((v) => v.id === step.vehicleHint) : null;
    if (hintVeh && hintVeh.unlocked && (hintVeh.discovered || hintVeh.type !== 'pickup') && activeVehicle !== hintVeh) {
      this.elGbSwitch.style.display = 'inline-block';
      this.elGbSwitch.textContent = `Switch to ${hintVeh.label}`;
      this.elGbSwitch.onclick = () => this.handlers.onSelectVehicle(hintVeh.id);
    } else {
      this.elGbSwitch.style.display = 'none';
    }
  }

  renderFleetBar(fleet, activeVehicle) {
    const sig = fleet
      .map((v) => `${v.id}:${v.unlocked ? 1 : 0}:${v.discovered ? 1 : 0}:${v === activeVehicle ? 1 : 0}`)
      .join('|');
    if (this._lastFleetSig === sig) return;
    this._lastFleetSig = sig;

    const brand = this.elFleetBar.querySelector('.mini-brand');
    this.elFleetBar.innerHTML = '';
    this.elFleetBar.appendChild(brand);

    for (const v of fleet) {
      if (!v.unlocked || (!v.discovered && v.type === 'pickup')) continue;
      const btn = document.createElement('button');
      btn.className = 'veh-btn' + (v === activeVehicle ? ' active' : '');
      btn.textContent = v.label;
      btn.addEventListener('click', () => this.handlers.onSelectVehicle(v.id));
      this.elFleetBar.appendChild(btn);
    }
  }

  renderMachineCard(v) {
    const spacedTitle = v.label.split('').join(' ');
    if (this.elMcHeader.textContent !== spacedTitle) {
      this.elMcHeader.textContent = spacedTitle;
    }

    const modAtt = v.modConfig?.attachment || 'bucket';
    const structSig = `${v.id}|${v.rangeIndex}|${v.brakeSet ? 1 : 0}|${v.autoLevel ? 1 : 0}|${v.floatMode ? 1 : 0}|${v.compactorOwned ? 1 : 0}|${v.compactorActive ? 1 : 0}|${modAtt}|${v.ranges.length}`;

    this._mcFrame++;
    const needsRebuild = structSig !== this._lastMcStructSig;
    if (!needsRebuild && this._mcFrame % 5 !== 0) return;

    const speedAbs = Math.abs(v.speed).toFixed(1);
    const maxSpd = v.getMaxSpeed().toFixed(1);

    let toolValue = v.toolName;
    const attTag = modAtt && modAtt !== 'bucket' ? ` [${modAtt.toUpperCase()}]` : '';
    if (v.type === 'dozer') {
      const mode = v.compactorActive
        ? 'COMPACTOR'
        : v.autoLevel
        ? 'AUTO-LVL'
        : v.floatMode
        ? 'FLOAT'
        : `${v.bladeOffset >= 0 ? '+' : ''}${v.bladeOffset.toFixed(2)}m`;
      toolValue = `${modAtt && modAtt !== 'bucket' ? modAtt : 'blade'} (${mode})`;
    } else if (v.type === 'loader' || v.type === 'excavator' || v.type === 'hauler') {
      const matInfo = MAT_INFO[v.loadMaterial];
      const matName = v.loadTonnes > 0.05 ? matInfo?.name : 'empty';
      toolValue = `${v.loadTonnes.toFixed(1)}/${v.maxLoadTonnes}t ${matName}${attTag}`;
    } else if (attTag) {
      toolValue = `${v.toolName}${attTag}`;
    }

    if (!needsRebuild) {
      if (this._mcSpeedEl) this._mcSpeedEl.textContent = `${speedAbs} / ${maxSpd} m/s`;
      if (this._mcValEl) this._mcValEl.textContent = toolValue;
      if (this._mcBoostEl) this._mcBoostEl.style.width = `${Math.round(v.boostEnergy * 100)}%`;
      return;
    }

    this._lastMcStructSig = structSig;

    const rangeCaps = v.ranges.length > 1
      ? v.ranges
          .map(
            (_, idx) =>
              `<span class="keycap ${v.rangeIndex === idx ? 'active-cap' : ''}" data-range="${idx}">${idx + 1}</span>`
          )
          .join('')
      : '<span class="keycap active-cap">1</span>';

    const compactorBtn =
      v.compactorOwned && (v.type === 'dozer' || v.type === 'loader')
        ? `<button class="mc-act-btn ${v.compactorActive ? 'on' : ''}" data-act="compactor">K Compact</button>`
        : '';

    let actionHintHtml = '';
    if (v.type === 'dozer') {
      actionHintHtml = `
        <div class="mc-actions">
          <button class="mc-act-btn ${v.autoLevel ? 'on' : ''}" data-act="autolevel">J Auto-Lvl</button>
          <button class="mc-act-btn ${v.floatMode ? 'on' : ''}" data-act="float">N Float</button>
          ${compactorBtn}
          <span class="mc-right"><span class="keycap">Q</span><span class="keycap">E</span> blade</span>
        </div>`;
    } else if (v.type === 'loader') {
      actionHintHtml = `
        <div class="mc-actions">
          ${compactorBtn}
          <span class="mc-right"><span class="keycap">Q</span><span class="keycap">E</span> boom</span>
          <span class="mc-right"><span class="keycap">R</span> scoop</span>
          <span class="mc-right"><span class="keycap">T</span> dump</span>
        </div>`;
    } else if (v.type === 'hauler') {
      actionHintHtml = `
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">R</span> tip bed</span>
          <span class="mc-right"><span class="keycap">G</span> pit-load</span>
        </div>`;
    } else if (v.type === 'excavator') {
      actionHintHtml = `
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">Z</span><span class="keycap">X</span> swing</span>
          <span class="mc-right"><span class="keycap">R</span> dig</span>
          <span class="mc-right"><span class="keycap">T</span> dump</span>
        </div>`;
    } else if (v.type === 'pickup' || v.type === 'dirtbike') {
      actionHintHtml = `
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">Shift</span> Turbo boost over river &amp; rings!</span>
        </div>`;
    } else {
      actionHintHtml = `
        <div class="mc-actions">
          <span class="mc-right">Near vehicle press <span class="keycap">F</span></span>
        </div>`;
    }

    this.elMcBody.innerHTML = `
      <div class="mc-row mc-row-primary">
        <div class="mc-left">
          <span class="mc-tag">RANGE</span>
          <span class="mc-range-num">${v.rangeIndex + 1}</span>
          <span class="mc-speed">${speedAbs} / ${maxSpd} m/s</span>
        </div>
        <div class="mc-right">${rangeCaps}</div>
      </div>
      <div class="mc-row mc-row-tool">
        <div class="mc-left">
          <span class="mc-tag">TOOL</span>
          <span class="mc-val">${toolValue}</span>
        </div>
        <div class="mc-right"><span class="keycap" data-act="enterExit">F</span> exit</div>
      </div>
      <div class="mc-row mc-row-turbo">
        <div class="mc-left">
          <span class="mc-tag">TURBO</span>
          <div class="boost-bar"><div class="boost-fill" style="width:${Math.round(v.boostEnergy * 100)}%"></div></div>
        </div>
        <div class="mc-right">
          <span class="keycap" data-act="light">L</span>
          <span class="keycap ${v.brakeSet ? 'active-cap' : ''}" data-act="brake">Space</span>
        </div>
      </div>
      ${actionHintHtml}
    `;

    this._mcSpeedEl = this.elMcBody.querySelector('.mc-speed');
    this._mcValEl = this.elMcBody.querySelector('.mc-val');
    this._mcBoostEl = this.elMcBody.querySelector('.boost-fill');

    this.elMcBody.querySelectorAll('[data-range]').forEach((el) => {
      el.addEventListener('click', () => this.handlers.onSetRange(Number(el.dataset.range)));
    });
    this.elMcBody.querySelectorAll('[data-act]').forEach((el) => {
      el.addEventListener('click', () => this.handlers.onMachineAction(el.dataset.act));
    });
  }

  renderCampaignCard(state, fleet, trackedStageId) {
    const doneStages = state.completedStages.length;
    this.elProgressLabel.textContent = `${doneStages}/${CAMPAIGN_STAGES.length} stages · ${state.contractsDone || 0} contracts`;
    this.elEarned.textContent = `$${state.money.toFixed(2)}`;

    const c = state.activeContract;
    const cProg = c ? getContractProgress(c, state) : null;

    const sig = [
      trackedStageId,
      doneStages,
      state.money.toFixed(0),
      state.dirtMoved.toFixed(1),
      state.treesFelled,
      state.crossedEastBank ? 1 : 0,
      state.gravelLoaded.toFixed(1),
      state.gravelLaidAtFord.toFixed(1),
      state.sandLoaded.toFixed(1),
      state.sandHauled.toFixed(1),
      state.azuriteHauled.toFixed(1),
      (state.roadCompacted || 0).toFixed(0),
      state.foundTruck ? 1 : 0,
      state.riverJumped ? 1 : 0,
      state.boulderSummit ? 1 : 0,
      state.boughtMachine ? 1 : 0,
      state.swampDrained ? 1 : 0,
      Math.round(state.swampDrainPct || 0),
      state.stuntRings.length,
      state.contractsDone || 0,
      c ? `${c.id}:${cProg.current.toFixed(1)}` : 'none',
      JSON.stringify(state.upgrades),
      fleet.map((v) => v.unlocked).join(''),
    ].join('|');

    if (this._lastJobSig === sig) return;
    this._lastJobSig = sig;

    const stagesHtml = CAMPAIGN_STAGES.map((stage) => {
      const isDone = state.completedStages.includes(stage.id);
      const isActive = stage.id === trackedStageId;
      const stepsHtml = isActive
        ? `<div class="step-list">${stage.steps
            .map((step) => {
              const sDone = step.check(state);
              return `
                <div class="step-row ${sDone ? 'done' : ''}">
                  <span>${sDone ? '✓' : '▸'} ${step.text}</span>
                  <span class="step-prog">${step.progress(state)}</span>
                </div>`;
            })
            .join('')}</div>`
        : '';

      return `
        <div class="stage-block ${isActive ? 'active-stage' : ''} ${isDone ? 'done-stage' : ''}" data-stage="${stage.id}">
          <div class="stage-head">
            <span>${isDone ? '✓ ' : `${stage.num}. `}${stage.title}</span>
            <span class="stage-pay">+$${stage.reward}</span>
          </div>
          ${stepsHtml}
        </div>
      `;
    }).join('');

    let contractHtml = '';
    if (c && cProg) {
      const pct = Math.min(100, Math.round((cProg.current / Math.max(1, cProg.target)) * 100));
      contractHtml = `
        <div class="contract-section">
          <div class="contract-box">
            <div class="contract-top">
              <span>CONTRACT #${(state.contractsDone || 0) + 1}: ${c.title}</span>
              <span class="stage-pay">+$${c.reward}</span>
            </div>
            <div class="contract-desc">${c.desc}</div>
            <div class="contract-bar"><div class="contract-fill" style="width:${pct}%"></div></div>
            <div class="contract-meta">
              <span>${cProg.current.toFixed(c.unit === 'trees' ? 0 : 1)} / ${cProg.target} ${c.unit}</span>
              <button class="contract-skip-btn" id="btn-reroll-contract">New Contract</button>
            </div>
          </div>
        </div>
      `;
    }

    this.elJobsBody.innerHTML = stagesHtml + contractHtml;

    this.elJobsBody.querySelectorAll('[data-stage]').forEach((el) => {
      el.addEventListener('click', () => this.handlers.onSelectStage(el.dataset.stage));
    });
    const rerollBtn = document.getElementById('btn-reroll-contract');
    if (rerollBtn) {
      rerollBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handlers.onRerollContract?.();
      });
    }

    this.elShopBody.innerHTML = SHOP_ITEMS.map((item) => {
      const owned =
        item.kind === 'vehicle'
          ? Boolean(fleet.find((v) => v.id === item.id)?.unlocked)
          : Boolean(state.upgrades[item.id]);
      const canBuy = !owned && state.money >= item.price;
      return `
        <div class="shop-item">
          <div class="shop-top">
            <span>${item.name}</span>
            <span>$${item.price}</span>
          </div>
          <div class="shop-desc">${item.desc}</div>
          <button class="shop-buy ${owned ? 'owned' : ''}" data-buy="${item.id}" ${owned || !canBuy ? 'disabled' : ''}>
            ${
              owned
                ? 'Owned ✓'
                : canBuy
                ? `Buy ($${item.price})`
                : `Need $${(item.price - state.money).toFixed(0)} more`
            }
          </button>
        </div>
      `;
    }).join('');

    this.elShopBody.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => this.handlers.onBuyItem(btn.dataset.buy));
    });
  }

  renderMinimap(terrain, fleet, activeVehicle, waypointTarget, collectedRings) {
    this.minimapFrame++;
    const stepFrames = this.isMobileHud ? 12 : 4;
    if (this.minimapFrame % stepFrames !== 0) return;
    if (!this.minimapCanvas || this.minimapCanvas.offsetParent === null) return;

    const ctx = this.minimapCtx;
    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;

    const step = 4;
    const cellPx = w / (GRID_RES / step);
    for (let j = 0; j < GRID_RES; j += step) {
      for (let i = 0; i < GRID_RES; i += step) {
        const k = terrain.idx(i, j);
        const y = terrain.heights[k];
        const [wx, wz] = terrain.gridToWorld(i, j);
        const inSwampWater =
          !terrain.swampDrained &&
          terrain.swampWaterLevel > 0.05 &&
          Math.hypot(wx - LANDMARKS.swampBasin.x, wz - LANDMARKS.swampBasin.z) < LANDMARKS.swampBasin.radius &&
          y < terrain.swampWaterLevel;

        if (y < WATER_LEVEL - 0.05) {
          ctx.fillStyle = '#3b9be8';
        } else if (inSwampWater) {
          ctx.fillStyle = '#4e7a56';
        } else {
          const c = MAT_INFO[terrain.materials[k]]?.color || [0.5, 0.5, 0.5];
          ctx.fillStyle = `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;
        }
        ctx.fillRect((i / GRID_RES) * w, (j / GRID_RES) * h, cellPx + 1, cellPx + 1);
      }
    }

    const toPx = (wx, wz) => [
      ((wx + WORLD_SIZE * 0.5) / WORLD_SIZE) * w,
      ((wz + WORLD_SIZE * 0.5) / WORLD_SIZE) * h,
    ];

    const drawPin = (wx, wz, color, size = 4) => {
      const [px, py] = toPx(wx, wz);
      ctx.fillStyle = '#15171a';
      ctx.fillRect(px - size / 2 - 1, py - size / 2 - 1, size + 2, size + 2);
      ctx.fillStyle = color;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    };

    drawPin(LANDMARKS.sandBay.x, LANDMARKS.sandBay.z, '#f4be16', 6);
    drawPin(LANDMARKS.sandPit.x, LANDMARKS.sandPit.z, '#f9e08d', 5);
    drawPin(LANDMARKS.azuriteVein.x, LANDMARKS.azuriteVein.z, '#3b82f6', 5);
    drawPin(LANDMARKS.boulderHillTop.x, LANDMARKS.boulderHillTop.z, '#4ade80', 5);
    drawPin(LANDMARKS.swampBasin.x, LANDMARKS.swampBasin.z, terrain.swampDrained ? '#60a5fa' : '#34d399', 5);

    for (const r of STUNT_RINGS) {
      if (collectedRings.includes(r.id)) continue;
      const [px, py] = toPx(r.x, r.z);
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    if (waypointTarget) {
      const [wx, wy] = toPx(waypointTarget.x, waypointTarget.z);
      ctx.beginPath();
      ctx.arc(wx, wy, 5.5 + Math.sin(Date.now() * 0.008) * 1.6, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffef5c';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    for (const v of fleet) {
      if (!v.unlocked || v.type === 'onfoot') continue;
      if (v.type === 'pickup' && !v.discovered) continue;
      const [px, py] = toPx(v.pos.x, v.pos.z);
      ctx.beginPath();
      ctx.arc(px, py, v === activeVehicle ? 4.2 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = v === activeVehicle ? '#ffffff' : v.type === 'pickup' ? '#ef4444' : '#f4be16';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#15171a';
      ctx.stroke();
    }

    if (activeVehicle) {
      const [px, py] = toPx(activeVehicle.pos.x, activeVehicle.pos.z);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.sin(activeVehicle.yaw) * 8, py + Math.cos(activeVehicle.yaw) * 8);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  renderFullMap(terrain, fleet, activeVehicle, waypointTarget, collectedRings) {
    if (!this.fullMapOpen) return;
    const ctx = this.fullMapCtx;
    const w = this.elFullMapCanvas.width;
    const h = this.elFullMapCanvas.height;

    // 1. Render full 280m terrain grid with elevation relief shading
    const step = 2;
    const cellPx = w / (GRID_RES / step);
    for (let j = 0; j < GRID_RES; j += step) {
      for (let i = 0; i < GRID_RES; i += step) {
        const k = terrain.idx(i, j);
        const y = terrain.heights[k];
        const [wx, wz] = terrain.gridToWorld(i, j);
        const inSwampWater =
          !terrain.swampDrained &&
          terrain.swampWaterLevel > 0.05 &&
          Math.hypot(wx - LANDMARKS.swampBasin.x, wz - LANDMARKS.swampBasin.z) < LANDMARKS.swampBasin.radius &&
          y < terrain.swampWaterLevel;

        if (y < WATER_LEVEL - 0.05) {
          ctx.fillStyle = '#3b9be8';
        } else if (inSwampWater) {
          ctx.fillStyle = '#4e7a56';
        } else {
          const c = MAT_INFO[terrain.materials[k]]?.color || [0.5, 0.5, 0.5];
          const shade = Math.max(0.75, Math.min(1.2, 0.88 + y * 0.02));
          ctx.fillStyle = `rgb(${Math.min(255, Math.round(c[0] * 255 * shade))},${Math.min(255, Math.round(c[1] * 255 * shade))},${Math.min(255, Math.round(c[2] * 255 * shade))})`;
        }
        ctx.fillRect((i / GRID_RES) * w, (j / GRID_RES) * h, cellPx + 0.8, cellPx + 0.8);
      }
    }

    // Subtle tactical grid lines
    ctx.strokeStyle = 'rgba(21, 23, 26, 0.16)';
    ctx.lineWidth = 1;
    for (let g = 1; g < 7; g++) {
      const p = (g / 7) * w;
      ctx.beginPath();
      ctx.moveTo(p, 0); ctx.lineTo(p, h);
      ctx.moveTo(0, p); ctx.lineTo(w, p);
      ctx.stroke();
    }

    const toPx = (wx, wz) => [
      ((wx + WORLD_SIZE * 0.5) / WORLD_SIZE) * w,
      ((wz + WORLD_SIZE * 0.5) / WORLD_SIZE) * h,
    ];

    const drawLandmarkTag = (wx, wz, label, bgColor) => {
      const [px, py] = toPx(wx, wz);
      ctx.font = '800 11px Inter, system-ui, sans-serif';
      const tw = ctx.measureText(label).width + 10;
      ctx.fillStyle = 'rgba(21, 23, 26, 0.88)';
      ctx.fillRect(px - tw / 2, py - 9, tw, 18);
      ctx.strokeStyle = bgColor;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(px - tw / 2, py - 9, tw, 18);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, px, py);
    };

    // 2. All Landmarks
    drawLandmarkTag(LANDMARKS.yard.x, LANDMARKS.yard.z - 8, 'WORK YARD', '#e5e7eb');
    drawLandmarkTag(LANDMARKS.sandBay.x, LANDMARKS.sandBay.z, 'SAND BAY', '#f4be16');
    drawLandmarkTag(LANDMARKS.gravelQuarry.x, LANDMARKS.gravelQuarry.z, 'GRAVEL QUARRY', '#aeb4b8');
    drawLandmarkTag(LANDMARKS.azuriteVein.x, LANDMARKS.azuriteVein.z, 'AZURITE CLIFF', '#3b82f6');
    drawLandmarkTag(LANDMARKS.ford.x, LANDMARKS.ford.z, 'RIVER FORD', '#60a5fa');
    drawLandmarkTag(LANDMARKS.jumpZone.x, LANDMARKS.jumpZone.z - 8, 'RIVER JUMP', '#fb923c');
    drawLandmarkTag(LANDMARKS.sandPit.x, LANDMARKS.sandPit.z, 'SAND PIT', '#facc15');
    if (terrain.conveyorBuilt) {
      drawLandmarkTag(LANDMARKS.sandConveyor.x, LANDMARKS.sandConveyor.z - 9, 'CONVEYOR 2×', '#4ade80');
    }
    drawLandmarkTag(
      LANDMARKS.swampBasin.x,
      LANDMARKS.swampBasin.z,
      terrain.swampDrained ? 'SUNKEN AZURITE' : 'MIRE SWAMP',
      terrain.swampDrained ? '#60a5fa' : '#34d399'
    );
    drawLandmarkTag(LANDMARKS.boulderHillTop.x, LANDMARKS.boulderHillTop.z, 'BOULDER SUMMIT', '#4ade80');
    drawLandmarkTag(LANDMARKS.hiddenTruck.x, LANDMARKS.hiddenTruck.z - 8, 'RADIO HILL', '#ef4444');

    // 3. Stunt Rings
    for (const r of STUNT_RINGS) {
      const done = collectedRings.includes(r.id);
      const [px, py] = toPx(r.x, r.z);
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.strokeStyle = done ? '#22c55e' : '#facc15';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // 4. Giant Boulder Live Position
    if (terrain.boulder) {
      const [bx, by] = toPx(terrain.boulder.pos.x, terrain.boulder.pos.z);
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#9ca3af';
      ctx.fill();
      ctx.strokeStyle = '#15171a';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 5. Active Waypoint Pulsing Crosshair
    if (waypointTarget) {
      const [wx, wy] = toPx(waypointTarget.x, waypointTarget.z);
      const pulse = 13 + Math.sin(Date.now() * 0.008) * 3;
      ctx.beginPath();
      ctx.arc(wx, wy, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffef5c';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // 6. Clickable Unlocked Vehicles
    this._fullMapVehicleHits = [];
    for (const v of fleet) {
      if (!v.unlocked || v.type === 'onfoot') continue;
      if (v.type === 'pickup' && !v.discovered) continue;
      const [px, py] = toPx(v.pos.x, v.pos.z);
      const isAct = v === activeVehicle;
      this._fullMapVehicleHits.push({ id: v.id, label: v.label, px, py });

      // Heading indicator
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.sin(v.yaw) * 18, py + Math.cos(v.yaw) * 18);
      ctx.strokeStyle = isAct ? '#ffffff' : '#15171a';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Vehicle dot
      ctx.beginPath();
      ctx.arc(px, py, isAct ? 10 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isAct ? '#ffffff' : v.type === 'pickup' ? '#ef4444' : '#f4be16';
      ctx.fill();
      ctx.strokeStyle = '#15171a';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Vehicle label pill
      ctx.font = '900 10px Inter, system-ui, sans-serif';
      const tw = ctx.measureText(v.label).width + 8;
      ctx.fillStyle = isAct ? '#15171a' : 'rgba(21, 23, 26, 0.85)';
      ctx.fillRect(px - tw / 2, py + 11, tw, 15);
      ctx.fillStyle = isAct ? '#f4be16' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(v.label, px, py + 18.5);
    }
  }
}
