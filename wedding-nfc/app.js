(() => {
  "use strict";

  const SPRITE_NAMES = [
    "groom-idle",
    "groom-walk1",
    "groom-walk2",
    "groom-walk3",
    "groom-jump",
    "groom-tux",
    "bride-idle",
    "bride-walk1",
    "bride-walk2",
    "bride-walk3",
    "bride-dress",
  ];

  // 16x28 (64x112 aspect) 16-bit shaded pixel-art SVG fallbacks (facing LEFT)
  function makeSvgUri(rects) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 28" shape-rendering="crispEdges">${rects}</svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  const BRIDE_HEAD = `
    <rect x="5" y="1" width="6" height="1" fill="#2b1b17"/>
    <rect x="4" y="2" width="8" height="2" fill="#5c3317"/>
    <rect x="5" y="2" width="4" height="1" fill="#7c4722"/>
    <rect x="4" y="4" width="2" height="6" fill="#5c3317"/>
    <rect x="10" y="4" width="2" height="7" fill="#46240e"/>
    <rect x="5" y="4" width="5" height="5" fill="#ffd2a6"/>
    <rect x="6" y="6" width="1" height="1" fill="#2b1b17"/>
    <rect x="5" y="8" width="2" height="1" fill="#e08e79"/>
  `;

  const FALLBACK_SVGS = {
    "groom-idle": makeSvgUri(`
      <rect x="5" y="1" width="6" height="2" fill="#2b1b17"/>
      <rect x="4" y="3" width="8" height="5" fill="#ffd2a6"/>
      <rect x="5" y="5" width="2" height="2" fill="#2b1b17"/>
      <rect x="6" y="5" width="1" height="1" fill="#ffffff"/>
      <rect x="4" y="8" width="8" height="8" fill="#d8c3a5"/>
      <rect x="5" y="16" width="6" height="5" fill="#6f4329"/>
      <rect x="5" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="9" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="4" y="25" width="3" height="2" fill="#1e293b"/>
      <rect x="9" y="25" width="3" height="2" fill="#1e293b"/>
    `),
    "groom-walk1": makeSvgUri(`
      <rect x="5" y="1" width="6" height="2" fill="#2b1b17"/>
      <rect x="4" y="3" width="8" height="5" fill="#ffd2a6"/>
      <rect x="4" y="8" width="8" height="8" fill="#d8c3a5"/>
      <rect x="5" y="16" width="6" height="5" fill="#6f4329"/>
      <rect x="4" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="10" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="3" y="25" width="3" height="2" fill="#1e293b"/>
      <rect x="10" y="25" width="3" height="2" fill="#1e293b"/>
    `),
    "groom-walk2": makeSvgUri(`
      <rect x="5" y="1" width="6" height="2" fill="#2b1b17"/>
      <rect x="4" y="3" width="8" height="5" fill="#ffd2a6"/>
      <rect x="4" y="8" width="8" height="8" fill="#d8c3a5"/>
      <rect x="5" y="16" width="6" height="5" fill="#6f4329"/>
      <rect x="6" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="8" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="5" y="25" width="3" height="2" fill="#1e293b"/>
      <rect x="8" y="25" width="3" height="2" fill="#1e293b"/>
    `),
    "groom-walk3": makeSvgUri(`
      <rect x="5" y="1" width="6" height="2" fill="#2b1b17"/>
      <rect x="4" y="3" width="8" height="5" fill="#ffd2a6"/>
      <rect x="4" y="8" width="8" height="8" fill="#d8c3a5"/>
      <rect x="5" y="16" width="6" height="5" fill="#6f4329"/>
      <rect x="4" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="10" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="3" y="25" width="3" height="2" fill="#1e293b"/>
      <rect x="10" y="25" width="3" height="2" fill="#1e293b"/>
    `),
    "groom-jump": null,
    "groom-tux": null,
    "bride-idle": makeSvgUri(`
      ${BRIDE_HEAD}
      <rect x="5" y="9" width="6" height="7" fill="#f472b6"/>
      <rect x="6" y="10" width="3" height="5" fill="#fbcfe8"/>
      <rect x="4" y="16" width="8" height="5" fill="#db2777"/>
      <rect x="5" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="9" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="4" y="25" width="3" height="2" fill="#831843"/>
      <rect x="9" y="25" width="3" height="2" fill="#831843"/>
    `),
    "bride-walk1": makeSvgUri(`
      ${BRIDE_HEAD}
      <rect x="5" y="9" width="6" height="7" fill="#f472b6"/>
      <rect x="6" y="10" width="3" height="5" fill="#fbcfe8"/>
      <rect x="4" y="16" width="8" height="5" fill="#db2777"/>
      <rect x="4" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="10" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="3" y="25" width="3" height="2" fill="#831843"/>
      <rect x="10" y="25" width="3" height="2" fill="#831843"/>
    `),
    "bride-walk2": makeSvgUri(`
      ${BRIDE_HEAD}
      <rect x="5" y="9" width="6" height="7" fill="#f472b6"/>
      <rect x="6" y="10" width="3" height="5" fill="#fbcfe8"/>
      <rect x="4" y="16" width="8" height="5" fill="#db2777"/>
      <rect x="6" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="8" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="5" y="25" width="3" height="2" fill="#831843"/>
      <rect x="8" y="25" width="3" height="2" fill="#831843"/>
    `),
    "bride-walk3": makeSvgUri(`
      ${BRIDE_HEAD}
      <rect x="5" y="9" width="6" height="7" fill="#f472b6"/>
      <rect x="6" y="10" width="3" height="5" fill="#fbcfe8"/>
      <rect x="4" y="16" width="8" height="5" fill="#db2777"/>
      <rect x="4" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="10" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="3" y="25" width="3" height="2" fill="#831843"/>
      <rect x="10" y="25" width="3" height="2" fill="#831843"/>
    `),
    "bride-dress": makeSvgUri(`
      <rect x="6" y="0" width="4" height="1" fill="#ffd12b"/>
      <rect x="4" y="1" width="8" height="2" fill="#5c3317"/>
      <rect x="11" y="2" width="2" height="10" fill="#eef6ff"/>
      <rect x="4" y="3" width="2" height="6" fill="#5c3317"/>
      <rect x="5" y="3" width="5" height="5" fill="#ffd2a6"/>
      <rect x="6" y="5" width="1" height="1" fill="#2b1b17"/>
      <rect x="5" y="9" width="6" height="5" fill="#ffffff"/>
      <rect x="4" y="14" width="8" height="5" fill="#f8fafc"/>
      <rect x="3" y="19" width="10" height="6" fill="#e2e8f0"/>
      <rect x="5" y="15" width="4" height="3" fill="#ffd6e0"/>
      <rect x="5" y="25" width="2" height="2" fill="#ffffff"/>
      <rect x="9" y="25" width="2" height="2" fill="#ffffff"/>
    `),
  };

  // 16-bit Pixel Heart & Sparkle SVGs (no system emojis)
  const PIXEL_HEART_SVG = `
    <svg viewBox="0 0 12 11" shape-rendering="crispEdges" class="pixel-svg">
      <rect x="2" y="0" width="3" height="1" fill="#2b1b17"/>
      <rect x="7" y="0" width="3" height="1" fill="#2b1b17"/>
      <rect x="1" y="1" width="4" height="1" fill="#e63946"/>
      <rect x="7" y="1" width="4" height="1" fill="#e63946"/>
      <rect x="0" y="2" width="12" height="3" fill="#e63946"/>
      <rect x="2" y="2" width="2" height="1" fill="#ff9ebb"/>
      <rect x="1" y="5" width="10" height="2" fill="#d62839"/>
      <rect x="2" y="7" width="8" height="1" fill="#b5172c"/>
      <rect x="3" y="8" width="6" height="1" fill="#b5172c"/>
      <rect x="4" y="9" width="4" height="1" fill="#8f1122"/>
      <rect x="5" y="10" width="2" height="1" fill="#2b1b17"/>
    </svg>
  `;

  const PIXEL_SPARKLE_SVG = `
    <svg viewBox="0 0 11 11" shape-rendering="crispEdges" class="pixel-svg">
      <rect x="5" y="0" width="1" height="11" fill="#ffe066"/>
      <rect x="0" y="5" width="11" height="1" fill="#ffe066"/>
      <rect x="4" y="3" width="3" height="5" fill="#fff8b8"/>
      <rect x="3" y="4" width="5" height="3" fill="#fff8b8"/>
      <rect x="5" y="5" width="1" height="1" fill="#ffffff"/>
    </svg>
  `;

  const resolvedSprites = {};
  const loadedPngs = new Set();

  function preloadSprites() {
    const loads = SPRITE_NAMES.map(
      (name) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            resolvedSprites[name] = `sprites/${name}.png`;
            loadedPngs.add(name);
            resolve();
          };
          img.onerror = () => {
            resolvedSprites[name] = FALLBACK_SVGS[name];
            resolve();
          };
          img.src = `sprites/${name}.png`;
        })
    );

    return Promise.all(loads).then(() => {
      // Keep 16-bit sprite consistency if jump/tux PNGs are not yet supplied
      if (!loadedPngs.has("groom-jump")) {
        resolvedSprites["groom-jump"] = resolvedSprites["groom-walk1"];
      }
      if (!loadedPngs.has("groom-tux")) {
        resolvedSprites["groom-tux"] = resolvedSprites["groom-idle"];
      }
    });
  }

  // DOM Elements
  const groomEl = document.getElementById("groom");
  const brideEl = document.getElementById("bride");
  const groomImg = document.getElementById("groom-img");
  const brideImg = document.getElementById("bride-img");
  const qBlockEl = document.getElementById("q-block");
  const ringEl = document.getElementById("ring");
  const bannerEl = document.getElementById("banner");
  const particlesEl = document.getElementById("particles");
  const startOverlay = document.getElementById("start-overlay");
  const playBtn = document.getElementById("play-btn");
  const replayBtn = document.getElementById("replay-btn");

  // Web Audio API (16-bit / Chiptune Synthesizer)
  let audioCtx = null;

  function unlockAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, startOffset, duration, type = "square", gainVal = 0.11) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playJumpSfx() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.18);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  function playCoinSfx() {
    if (!audioCtx) return;
    playTone(987.77, 0, 0.09, "square", 0.11); // B5
    playTone(1318.51, 0.08, 0.34, "square", 0.11); // E6
  }

  function playFanfareSfx() {
    if (!audioCtx) return;
    const notes = [
      [523.25, 0.0, 0.14],   // C5
      [659.25, 0.14, 0.14],  // E5
      [783.99, 0.28, 0.14],  // G5
      [1046.5, 0.44, 0.32],  // C6
      [783.99, 0.78, 0.14],  // G5
      [1046.5, 0.94, 0.55],  // C6
    ];
    for (const [freq, offset, dur] of notes) {
      playTone(freq, offset, dur, "square", 0.09);
      playTone(freq * 0.5, offset, dur, "triangle", 0.1);
    }
  }

  // Timeline management
  const WALK_FRAMES = ["walk1", "walk2", "walk3", "walk2"];
  let timers = [];
  let walkInterval = null;
  let particleInterval = null;

  function schedule(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearAllTimers() {
    timers.forEach(clearTimeout);
    timers = [];
    if (walkInterval) {
      clearInterval(walkInterval);
      walkInterval = null;
    }
    if (particleInterval) {
      clearInterval(particleInterval);
      particleInterval = null;
    }
  }

  function setSprite(imgEl, name) {
    imgEl.src = resolvedSprites[name] || FALLBACK_SVGS[name];
  }

  function spawnParticle() {
    const el = document.createElement("span");
    el.className = "particle";
    el.innerHTML = Math.random() > 0.35 ? PIXEL_HEART_SVG : PIXEL_SPARKLE_SVG;
    const xOffset = (Math.random() - 0.5) * 140;
    const dxMid = (Math.random() - 0.5) * 24;
    const dxEnd = dxMid + (Math.random() - 0.5) * 32;
    el.style.left = `calc(50% + ${xOffset.toFixed(0)}px)`;
    el.style.setProperty("--dx-mid", `${dxMid.toFixed(0)}px`);
    el.style.setProperty("--dx-end", `${dxEnd.toFixed(0)}px`);
    particlesEl.appendChild(el);
    setTimeout(() => el.remove(), 2300);
  }

  function resetScene() {
    clearAllTimers();

    groomEl.style.transition = "none";
    brideEl.style.transition = "none";

    groomEl.classList.remove("step-transition", "flash");
    brideEl.classList.remove("step-transition", "flash", "dress-wide");

    // Sprites face LEFT by default: flip groom (walking right), keep bride unflipped (walking left)
    groomEl.classList.add("flipped");
    brideEl.classList.remove("flipped");

    groomEl.style.left = "-76px";
    groomEl.style.bottom = "16%";
    brideEl.style.left = "calc(100% + 12px)";
    brideEl.style.bottom = "16%";

    setSprite(groomImg, "groom-idle");
    setSprite(brideImg, "bride-idle");

    qBlockEl.classList.remove("used", "bonk");
    ringEl.classList.remove("pop");
    bannerEl.classList.remove("show");
    particlesEl.innerHTML = "";
    replayBtn.hidden = true;

    void groomEl.offsetWidth;
    groomEl.style.transition = "";
    brideEl.style.transition = "";
  }

  function runSequence() {
    resetScene();

    // 0.0s - 2.8s: Walk toward center beneath ? block
    let walkIdx = 0;
    groomEl.style.left = "calc(50% - 32px)";
    brideEl.style.left = "calc(50% + 28px)";

    setSprite(groomImg, `groom-${WALK_FRAMES[0]}`);
    setSprite(brideImg, `bride-${WALK_FRAMES[0]}`);

    walkInterval = setInterval(() => {
      walkIdx = (walkIdx + 1) % WALK_FRAMES.length;
      const frame = WALK_FRAMES[walkIdx];
      setSprite(groomImg, `groom-${frame}`);
      setSprite(brideImg, `bride-${frame}`);
    }, 160);

    schedule(() => {
      if (walkInterval) {
        clearInterval(walkInterval);
        walkInterval = null;
      }
      setSprite(groomImg, "groom-idle");
      setSprite(brideImg, "bride-idle");
    }, 2800);

    // 2.9s - 3.12s: Groom jumps up and bonks ? block
    schedule(() => {
      setSprite(groomImg, "groom-jump");
      groomEl.style.bottom = "calc(16% + 44px)";
      playJumpSfx();
    }, 2900);

    schedule(() => {
      qBlockEl.classList.add("bonk", "used");
      ringEl.classList.add("pop");
      playCoinSfx();
    }, 3120);

    // Land back on ground
    schedule(() => {
      groomEl.style.bottom = "16%";
    }, 3220);

    schedule(() => {
      setSprite(groomImg, "groom-idle");
    }, 3380);

    // 3.45s: Step closer together at center
    schedule(() => {
      groomEl.classList.add("step-transition");
      brideEl.classList.add("step-transition");
      groomEl.style.left = "calc(50% - 62px)";
      brideEl.style.left = "calc(50% - 2px)";
    }, 3450);

    // 4.0s - 4.75s: Power-up strobe flash + wedding fanfare
    schedule(() => {
      groomEl.classList.add("flash");
      brideEl.classList.add("flash");
      playFanfareSfx();
    }, 4000);

    // 4.75s+: Wedding attire, 16-bit hearts/sparkles, RPG parchment banner
    schedule(() => {
      groomEl.classList.remove("flash");
      brideEl.classList.remove("flash");
      brideEl.classList.add("dress-wide");
      brideEl.style.left = "calc(50% - 8px)";
      setSprite(groomImg, "groom-tux");
      setSprite(brideImg, "bride-dress");

      bannerEl.classList.add("show");
      replayBtn.hidden = false;

      for (let i = 0; i < 6; i++) {
        schedule(spawnParticle, i * 110);
      }
      particleInterval = setInterval(spawnParticle, 320);
      schedule(() => {
        if (particleInterval) {
          clearInterval(particleInterval);
          particleInterval = null;
        }
      }, 4500);
    }, 4750);
  }

  const spritesReady = preloadSprites().then(() => {
    setSprite(groomImg, "groom-idle");
    setSprite(brideImg, "bride-idle");
  });

  function startAnimation() {
    unlockAudio();
    startOverlay.classList.add("hidden");
    spritesReady.then(() => {
      runSequence();
    });
  }

  playBtn.addEventListener("click", startAnimation);
  replayBtn.addEventListener("click", () => {
    unlockAudio();
    runSequence();
  });
})();
