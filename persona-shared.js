/* Shared Dark Hour Mode persistence & Makoto Yuki MP3 Player BGM across Persona pages */
(function () {
  const STATE_PREFIX = 'P3R_STATE:';
  const SS_KEY = 'p3r_session_state';
  const BGM_SRC = 'media/Color%20Your%20Night%20(Instrumental).webm';
  const BGM_DEFAULT_VOLUME = 0.10;

  // Clear legacy localStorage keys so fresh visits always start with Dark Hour OFF
  ['p3r_dark_hour', 'p3r_bgm_muted', 'p3r_bgm_time'].forEach((k) => {
    try { window.localStorage.removeItem(k); } catch (_) {}
  });

  function isPageReload() {
    try {
      const nav = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      if (nav && nav.type) return nav.type === 'reload';
      if (window.performance && performance.navigation) return performance.navigation.type === 1;
    } catch (_) {}
    return false;
  }

  function readState() {
    let raw = null;
    try {
      raw = window.sessionStorage.getItem(SS_KEY);
    } catch (_) {}
    // Fallback to tab-scoped window.name so cross-page state also survives file:// navigation
    if (!raw && typeof window.name === 'string' && window.name.startsWith(STATE_PREFIX)) {
      raw = window.name.slice(STATE_PREFIX.length);
    }
    if (!raw) return { dark: false, muted: false, time: 0 };
    try {
      const parsed = JSON.parse(raw);
      return {
        dark: Boolean(parsed.dark),
        muted: Boolean(parsed.muted),
        time: Number.isFinite(Number(parsed.time)) ? Math.max(0, Number(parsed.time)) : 0
      };
    } catch (_) {
      return { dark: false, muted: false, time: 0 };
    }
  }

  function writeState(patch) {
    const next = Object.assign(readState(), patch);
    const serialized = JSON.stringify(next);
    try {
      window.sessionStorage.setItem(SS_KEY, serialized);
    } catch (_) {}
    try {
      window.name = STATE_PREFIX + serialized;
    } catch (_) {}
    return next;
  }

  const SHARED_CSS = `
    .floating-stack {
      position: fixed;
      right: 22px;
      bottom: 24px;
      z-index: 45;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
    }

    .eq-bars {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 10px;
    }

    .eq-bars span {
      width: 2px;
      height: 3px;
      background: currentColor;
    }

    .bgm-btn[aria-pressed="true"] .eq-bars span {
      animation: eqBounce 0.65s ease-in-out infinite alternate;
    }
    .bgm-btn[aria-pressed="true"] .eq-bars span:nth-child(1) { height: 7px; animation-delay: 0s; }
    .bgm-btn[aria-pressed="true"] .eq-bars span:nth-child(2) { height: 8px; animation-delay: 0.15s; }
    .bgm-btn[aria-pressed="true"] .eq-bars span:nth-child(3) { height: 5px; animation-delay: 0.3s; }

    @keyframes eqBounce {
      0% { transform: scaleY(0.35); }
      100% { transform: scaleY(1); }
    }

    /* Makoto Yuki Sony NW-S203F Cylindrical MP3 Player */
    .bgm-btn {
      appearance: none;
      border: 0;
      background: transparent;
      padding: 0;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      filter: drop-shadow(0 8px 18px rgba(3, 8, 24, 0.72));
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease;
    }

    .bgm-btn:hover {
      transform: translateY(-2px);
      filter: drop-shadow(0 10px 22px rgba(22, 207, 251, 0.36));
    }

    .bgm-btn[aria-pressed="true"] {
      filter: drop-shadow(0 0 12px rgba(22, 207, 251, 0.42)) drop-shadow(0 8px 18px rgba(3, 8, 24, 0.72));
    }

    body.dark-hour .bgm-btn:hover,
    body.dark-hour .bgm-btn[aria-pressed="true"] {
      filter: drop-shadow(0 0 12px rgba(27, 227, 122, 0.45)) drop-shadow(0 8px 18px rgba(2, 14, 12, 0.75));
    }

    .mp3-shell {
      position: relative;
      display: inline-flex;
      align-items: center;
      height: 28px;
      padding: 0 5px 0 7px;
      gap: 5px;
      border-radius: 14px 11px 11px 14px;
      background: linear-gradient(180deg, #F3F8FD 0%, #CFDCEB 24%, #95A8BE 54%, #BACAE0 78%, #63758C 100%);
      border: 1px solid rgba(244, 250, 255, 0.72);
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9), inset 0 -2px 3px rgba(15, 23, 42, 0.45);
    }

    .mp3-shell::before {
      content: "";
      position: absolute;
      left: 8px;
      top: 1px;
      bottom: 1px;
      width: 1.5px;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.42), rgba(255, 255, 255, 0.55), rgba(15, 23, 42, 0.48));
    }

    .mp3-cap-dot {
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: #475569;
      box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.6);
      margin-right: 3px;
      flex-shrink: 0;
    }

    .mp3-oled {
      width: 74px;
      height: 17px;
      padding: 0 5px;
      border-radius: 3px;
      background: linear-gradient(180deg, #030815 0%, #07142B 100%);
      border: 1px solid rgba(15, 23, 42, 0.85);
      box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.85), 0 1px 0 rgba(255, 255, 255, 0.45);
      display: inline-flex;
      align-items: center;
      gap: 4px;
      overflow: hidden;
      color: var(--text-muted, #9BB8D9);
      transition: color 0.25s ease, box-shadow 0.25s ease;
    }

    .mp3-oled .eq-bars {
      height: 8px;
      gap: 1.5px;
    }

    .bgm-btn[aria-pressed="true"] .mp3-oled {
      color: var(--accent-ice, #77FEFC);
      box-shadow: inset 0 0 8px rgba(22, 207, 251, 0.35), 0 1px 0 rgba(255, 255, 255, 0.5);
    }

    body.dark-hour .bgm-btn[aria-pressed="true"] .mp3-oled {
      box-shadow: inset 0 0 8px rgba(27, 227, 122, 0.38), 0 1px 0 rgba(255, 255, 255, 0.5);
    }

    .mp3-screen-text {
      position: relative;
      flex: 1;
      overflow: hidden;
      white-space: nowrap;
      font-family: var(--font-display, 'Bai Jamjuree', sans-serif);
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-align: left;
    }

    .mp3-txt-off {
      display: inline-block;
      opacity: 0.78;
    }

    .mp3-txt-on {
      display: none;
      text-shadow: 0 0 6px currentColor;
    }

    .bgm-btn[aria-pressed="true"] .mp3-txt-off {
      display: none;
    }

    .bgm-btn[aria-pressed="true"] .mp3-txt-on {
      display: inline-block;
      padding-left: 100%;
      animation: mp3Marquee 8.5s linear infinite;
    }

    @keyframes mp3Marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
    }

    .mp3-jog {
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: linear-gradient(145deg, #253347 0%, #0D1726 100%);
      border: 1.5px solid #94A3B8;
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.25), 0 1px 2px rgba(0, 0, 0, 0.45);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #CBD5E1;
      flex-shrink: 0;
      transition: border-color 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
    }

    .bgm-btn[aria-pressed="true"] .mp3-jog {
      border-color: var(--accent-cyan, #16CFFB);
      color: var(--accent-ice, #77FEFC);
      box-shadow: 0 0 8px rgba(22, 207, 251, 0.7), inset 0 0 5px rgba(22, 207, 251, 0.3);
    }

    body.dark-hour .bgm-btn[aria-pressed="true"] .mp3-jog {
      border-color: var(--accent-darkhour, #1BE37A);
      box-shadow: 0 0 8px rgba(27, 227, 122, 0.75), inset 0 0 5px rgba(27, 227, 122, 0.3);
    }

    .mp3-ico-pause { display: none; }
    .bgm-btn[aria-pressed="true"] .mp3-ico-play { display: none; }
    .bgm-btn[aria-pressed="true"] .mp3-ico-pause { display: block; }

    .mp3-loop {
      width: 7px;
      height: 12px;
      margin-left: -2px;
      border: 1.8px solid #B8C8DB;
      border-left: 0;
      border-radius: 0 6px 6px 0;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
      flex-shrink: 0;
    }

    body.reduced-motion .bgm-btn[aria-pressed="true"] .eq-bars span {
      animation: none !important;
    }

    body.reduced-motion .bgm-btn[aria-pressed="true"] .mp3-txt-on {
      animation: none !important;
      padding-left: 0 !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .bgm-btn[aria-pressed="true"] .eq-bars span {
        animation: none !important;
      }

      .bgm-btn[aria-pressed="true"] .mp3-txt-on {
        animation: none !important;
        padding-left: 0 !important;
      }
    }

    @media print {
      .floating-stack {
        display: none !important;
      }
    }
  `;

  const MP3_BTN_HTML = `
    <button type="button" class="bgm-btn" id="btnBgm" aria-pressed="false" aria-label="Toggle background music (Makoto Yuki MP3 Player)" title="BGM: Color Your Night (Instrumental)">
      <span class="mp3-shell">
        <span class="mp3-cap-dot" aria-hidden="true"></span>
        <span class="mp3-oled">
          <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="mp3-screen-text">
            <span class="mp3-txt-off">BGM OFF</span>
            <span class="mp3-txt-on">♪ COLOR YOUR NIGHT</span>
          </span>
        </span>
        <span class="mp3-jog" aria-hidden="true">
          <svg class="mp3-ico-play" width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="7,4 20,12 7,20" />
          </svg>
          <svg class="mp3-ico-pause" width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4.5" height="14" rx="1" />
            <rect x="13.5" y="5" width="4.5" height="14" rx="1" />
          </svg>
        </span>
      </span>
      <span class="mp3-loop" aria-hidden="true"></span>
    </button>
  `;

  function injectSharedCss() {
    if (!document.head || document.getElementById('p3rSharedCss')) return;
    const style = document.createElement('style');
    style.id = 'p3rSharedCss';
    style.textContent = SHARED_CSS;
    document.head.insertBefore(style, document.head.firstChild);
  }

  function ensureBgmDom() {
    let btnBgm = document.getElementById('btnBgm');
    if (!btnBgm) {
      let stack = document.querySelector('.floating-stack');
      if (!stack) {
        stack = document.createElement('div');
        stack.className = 'floating-stack';
        document.body.appendChild(stack);
      }
      stack.insertAdjacentHTML('beforeend', MP3_BTN_HTML);
      btnBgm = document.getElementById('btnBgm');
    }

    let bgmAudio = document.getElementById('bgmAudio');
    if (!bgmAudio) {
      bgmAudio = document.createElement('audio');
      bgmAudio.id = 'bgmAudio';
      bgmAudio.src = BGM_SRC;
      bgmAudio.loop = true;
      bgmAudio.preload = 'auto';
      document.body.appendChild(bgmAudio);
    }

    return { btnBgm, bgmAudio };
  }

  window.initPersonaShared = function initPersonaShared(opts) {
    const options = opts || {};
    injectSharedCss();

    const reloaded = isPageReload();
    if (reloaded) {
      writeState({ time: 0 });
    }
    const initialState = readState();

    // 1. Dark Hour Mode: default OFF on fresh open, persisted across same-tab page transitions
    const btnDarkHour = document.getElementById('btnDarkHour');
    let darkHourOn = initialState.dark;

    const applyDarkHour = (active, fromUser) => {
      darkHourOn = Boolean(active);
      document.body.classList.toggle('dark-hour', darkHourOn);
      if (btnDarkHour) btnDarkHour.setAttribute('aria-pressed', String(darkHourOn));
      if (fromUser) writeState({ dark: darkHourOn });
      if (typeof options.onDarkHourChange === 'function') {
        options.onDarkHourChange(darkHourOn, Boolean(fromUser));
      }
    };

    applyDarkHour(darkHourOn, false);

    if (btnDarkHour) {
      btnDarkHour.addEventListener('click', () => {
        if (typeof options.onSfx === 'function') options.onSfx('select');
        applyDarkHour(!darkHourOn, true);
      });
    }

    // 2. BGM Makoto Yuki MP3 Player: continues across pages, restarts from 0:00 on refresh
    const { btnBgm, bgmAudio } = ensureBgmDom();
    if (!btnBgm || !bgmAudio) return;

    let bgmUserMuted = initialState.muted;
    let removeUnlock = null;
    let lastTimeSaved = 0;

    bgmAudio.volume = BGM_DEFAULT_VOLUME;

    const clearUnlock = () => {
      if (removeUnlock) {
        removeUnlock();
        removeUnlock = null;
      }
    };

    const syncBgmUi = (playing) => {
      btnBgm.setAttribute('aria-pressed', String(playing));
    };

    const saveBgmTime = () => {
      const t = bgmAudio.currentTime;
      if (Number.isFinite(t) && t >= 0) {
        writeState({ time: Number(t.toFixed(2)) });
      }
    };

    const restoreBgmTime = (targetTime) => {
      const saved = typeof targetTime === 'number' ? targetTime : readState().time;
      const seek = () => {
        try {
          if (!Number.isFinite(saved) || saved <= 0) {
            bgmAudio.currentTime = 0;
            return;
          }
          const maxT = Number.isFinite(bgmAudio.duration) && bgmAudio.duration > 1 ? bgmAudio.duration - 0.25 : saved;
          bgmAudio.currentTime = Math.min(saved, maxT);
        } catch (_) {}
      };

      if (bgmAudio.readyState >= 1) {
        seek();
      } else {
        bgmAudio.addEventListener('loadedmetadata', seek, { once: true });
      }
    };

    const tryStartBgm = () => {
      if (bgmUserMuted || !bgmAudio.paused) return;
      bgmAudio.volume = BGM_DEFAULT_VOLUME;
      const p = bgmAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => syncBgmUi(true)).catch(() => {
          syncBgmUi(false);
          if (removeUnlock) return;
          const unlock = (e) => {
            if (e.target && e.target.closest && e.target.closest('#btnBgm')) return;
            clearUnlock();
            if (!bgmUserMuted && bgmAudio.paused) {
              bgmAudio.volume = BGM_DEFAULT_VOLUME;
              bgmAudio.play().then(() => syncBgmUi(true)).catch(() => {});
            }
          };
          document.addEventListener('pointerdown', unlock);
          document.addEventListener('keydown', unlock);
          removeUnlock = () => {
            document.removeEventListener('pointerdown', unlock);
            document.removeEventListener('keydown', unlock);
          };
        });
      }
    };

    bgmAudio.addEventListener('play', () => {
      clearUnlock();
      syncBgmUi(true);
    });

    bgmAudio.addEventListener('pause', () => {
      syncBgmUi(false);
      saveBgmTime();
    });

    bgmAudio.addEventListener('timeupdate', () => {
      const now = Date.now();
      if (now - lastTimeSaved >= 250) {
        lastTimeSaved = now;
        saveBgmTime();
      }
    });

    btnBgm.addEventListener('click', () => {
      clearUnlock();
      if (typeof options.onSfx === 'function') options.onSfx('select');
      if (!bgmAudio.paused) {
        bgmUserMuted = true;
        saveBgmTime();
        writeState({ muted: true });
        bgmAudio.pause();
        syncBgmUi(false);
        if (typeof options.onBgmToggle === 'function') options.onBgmToggle(false, false);
      } else {
        bgmUserMuted = false;
        writeState({ muted: false });
        bgmAudio.volume = BGM_DEFAULT_VOLUME;
        const p = bgmAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            syncBgmUi(true);
            if (typeof options.onBgmToggle === 'function') options.onBgmToggle(true, false);
          }).catch(() => {
            syncBgmUi(false);
            if (typeof options.onBgmToggle === 'function') options.onBgmToggle(false, true);
          });
        }
      }
    });

    // Save exact playback position right before navigating via links or page lifecycle events
    document.addEventListener(
      'click',
      (e) => {
        if (e.target && e.target.closest && e.target.closest('a[href]')) saveBgmTime();
      },
      true
    );
    window.addEventListener('pagehide', saveBgmTime);
    window.addEventListener('beforeunload', saveBgmTime);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveBgmTime();
    });

    // Re-sync state when navigating back/forward (handles browser bfcache)
    window.addEventListener('pageshow', (e) => {
      if (!e.persisted) return;
      const st = readState();
      applyDarkHour(st.dark, false);
      bgmUserMuted = st.muted;
      if (bgmUserMuted) {
        clearUnlock();
        if (!bgmAudio.paused) bgmAudio.pause();
        syncBgmUi(false);
      } else {
        restoreBgmTime(st.time);
        tryStartBgm();
      }
    });

    restoreBgmTime(reloaded ? 0 : initialState.time);
    tryStartBgm();
  };
})();
