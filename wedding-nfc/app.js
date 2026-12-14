(() => {
  "use strict";

  const SPRITE_NAMES = [
    "groom-idle",
    "groom-walk1",
    "groom-walk2",
    "groom-walk3",
    "groom-jump",
    "groom-jump1",
    "groom-jump2",
    "groom-jump3",
    "groom-jump4",
    "groom-jump5",
    "groom-tux",
    "bride-idle",
    "bride-walk1",
    "bride-walk2",
    "bride-walk3",
    "bride-dress",
    "bride-dress-2",
    "guy-pop1",
    "guy-pop2",
    "guy-pop3",
    "guy-pop4",
    "girl-pop1",
    "girl-pop2",
    "girl-pop3",
    "girl-pop4",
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

  // Prototype 16x28 Gift-Giver SVGs (facing LEFT)
  const GIVER1_HEAD = `
    <rect x="5" y="1" width="6" height="2" fill="#2b1b17"/>
    <rect x="4" y="3" width="8" height="5" fill="#ffd2a6"/>
    <rect x="5" y="5" width="1" height="2" fill="#2b1b17"/>
  `;
  const GIVER2_HEAD = `
    <rect x="5" y="1" width="6" height="2" fill="#4a2c18"/>
    <rect x="4" y="2" width="2" height="7" fill="#4a2c18"/>
    <rect x="10" y="2" width="2" height="7" fill="#4a2c18"/>
    <rect x="5" y="3" width="6" height="5" fill="#ffd2a6"/>
    <rect x="6" y="5" width="1" height="2" fill="#2b1b17"/>
  `;
  const POPPER_CONE = `
    <rect x="1" y="10" width="3" height="2" fill="#f7b731"/>
    <rect x="0" y="9" width="2" height="2" fill="#e63946"/>
  `;
  const GIVER_SVGS = {
    "giver1-walk1": makeSvgUri(`
      ${GIVER1_HEAD}
      <rect x="4" y="8" width="8" height="8" fill="#3b82f6"/>
      <rect x="5" y="16" width="6" height="5" fill="#1e293b"/>
      <rect x="4" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="10" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="3" y="25" width="3" height="2" fill="#2b1b17"/>
      <rect x="10" y="25" width="3" height="2" fill="#2b1b17"/>
    `),
    "giver1-walk2": makeSvgUri(`
      ${GIVER1_HEAD}
      <rect x="4" y="8" width="8" height="8" fill="#3b82f6"/>
      <rect x="5" y="16" width="6" height="5" fill="#1e293b"/>
      <rect x="6" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="8" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="5" y="25" width="3" height="2" fill="#2b1b17"/>
      <rect x="8" y="25" width="3" height="2" fill="#2b1b17"/>
    `),
    "giver1-pop": makeSvgUri(`
      ${GIVER1_HEAD}
      ${POPPER_CONE}
      <rect x="4" y="8" width="8" height="8" fill="#3b82f6"/>
      <rect x="2" y="11" width="3" height="2" fill="#ffd2a6"/>
      <rect x="5" y="16" width="6" height="5" fill="#1e293b"/>
      <rect x="5" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="9" y="21" width="2" height="4" fill="#1e293b"/>
      <rect x="4" y="25" width="3" height="2" fill="#2b1b17"/>
      <rect x="9" y="25" width="3" height="2" fill="#2b1b17"/>
    `),
    "giver2-walk1": makeSvgUri(`
      ${GIVER2_HEAD}
      <rect x="5" y="8" width="6" height="7" fill="#a855f7"/>
      <rect x="4" y="15" width="8" height="6" fill="#7e22ce"/>
      <rect x="4" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="10" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="3" y="25" width="3" height="2" fill="#581c87"/>
      <rect x="10" y="25" width="3" height="2" fill="#581c87"/>
    `),
    "giver2-walk2": makeSvgUri(`
      ${GIVER2_HEAD}
      <rect x="5" y="8" width="6" height="7" fill="#a855f7"/>
      <rect x="4" y="15" width="8" height="6" fill="#7e22ce"/>
      <rect x="6" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="8" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="5" y="25" width="3" height="2" fill="#581c87"/>
      <rect x="8" y="25" width="3" height="2" fill="#581c87"/>
    `),
    "giver2-pop": makeSvgUri(`
      ${GIVER2_HEAD}
      ${POPPER_CONE}
      <rect x="5" y="8" width="6" height="7" fill="#a855f7"/>
      <rect x="2" y="11" width="3" height="2" fill="#ffd2a6"/>
      <rect x="4" y="15" width="8" height="6" fill="#7e22ce"/>
      <rect x="5" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="9" y="21" width="2" height="4" fill="#ffd2a6"/>
      <rect x="4" y="25" width="3" height="2" fill="#581c87"/>
      <rect x="9" y="25" width="3" height="2" fill="#581c87"/>
    `),
  };

  const resolvedSprites = {};
  const loadedPngs = new Set();

  function preloadSprites() {
    const loads = SPRITE_NAMES.map(
      (name) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            resolvedSprites[name] = `sprites/${name}.png?v=64`;
            loadedPngs.add(name);
            if (typeof img.decode === "function") {
              img.decode().catch(() => {}).finally(resolve);
            } else {
              resolve();
            }
          };
          img.onerror = () => {
            resolvedSprites[name] = FALLBACK_SVGS[name];
            resolve();
          };
          img.src = `sprites/${name}.png?v=64`;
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
  const dogEl = document.getElementById("dog");
  const finalPoseEl = document.getElementById("final-pose");
  const giverLeftEl = document.getElementById("giver-left");
  const giverRightEl = document.getElementById("giver-right");
  const respawnLeftEl = document.getElementById("respawn-left");
  const respawnRightEl = document.getElementById("respawn-right");
  const giverLeftImg = document.getElementById("giver-left-img");
  const giverRightImg = document.getElementById("giver-right-img");
  const groomImg = document.getElementById("groom-img");
  const brideImg = document.getElementById("bride-img");
  const qBlockEl = document.getElementById("q-block");
  const ringEl = document.getElementById("ring");
  const bannerEl = document.getElementById("banner");
  const particlesEl = document.getElementById("particles");
  const startOverlay = document.getElementById("start-overlay");
  const playBtn = document.getElementById("play-btn");
  const finaleActions = document.getElementById("finale-actions");
  const replayBtn = document.getElementById("replay-btn");

  let entranceMode = "sides"; // randomized on every play ("sides" | "clouds")
  let leftSwatted = false;
  let rightSwatted = false;
  let finalPoseTimer = null;
  let isHoldingCouple = false;
  let couplePressStart = 0;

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

  function playPopperSfx() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function playSwatSfx() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    // Punch thud + cartoon launch whistle
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = "square";
    osc1.frequency.setValueAtTime(180, now);
    osc1.frequency.exponentialRampToValueAtTime(55, now + 0.1);
    gain1.gain.setValueAtTime(0.2, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    osc1.start(now);
    osc1.stop(now + 0.13);

    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(360, now + 0.04);
    osc2.frequency.exponentialRampToValueAtTime(1100, now + 0.28);
    gain2.gain.setValueAtTime(0.12, now + 0.04);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);
    osc2.start(now + 0.04);
    osc2.stop(now + 0.31);
  }

  function playKissSfx() {
    if (!audioCtx) return;
    playTone(1318.51, 0.0, 0.08, "triangle", 0.12); // E6
    playTone(1661.22, 0.07, 0.14, "triangle", 0.12); // G#6
  }

  function playStepSfx(alt = false) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(alt ? 240 : 290, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.065);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Timeline management
  const WALK_FRAMES = ["walk1", "walk2", "walk3", "walk2"];
  let timers = [];
  let walkInterval = null;
  let giverWalkInterval = null;
  let confettiRainInterval = null;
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
    if (giverWalkInterval) {
      clearInterval(giverWalkInterval);
      giverWalkInterval = null;
    }
    if (confettiRainInterval) {
      clearInterval(confettiRainInterval);
      confettiRainInterval = null;
    }
    if (finalPoseTimer) {
      clearTimeout(finalPoseTimer);
      finalPoseTimer = null;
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

  function spawnConfettiBurst(originLeftCss, dir, isCloud = false) {
    const colors = ["#ff4d6d", "#ffd12b", "#48bfe3", "#7ed957", "#c77dff"];
    const count = isCloud ? 12 : 16;
    for (let i = 0; i < count; i++) {
      const outer = document.createElement("span");
      outer.className = isCloud ? "confetti-rain" : "confetti";
      outer.style.left = originLeftCss;

      const inner = document.createElement("span");
      inner.className = "confetti-piece";
      inner.style.background = colors[i % colors.length];

      const burstX = (4 + Math.random() * 34) * dir;
      const burstY = isCloud ? -(8 + Math.random() * 18) : -(24 + Math.random() * 24);
      const endY = isCloud ? "82cqw" : "22cqw";
      const dur = (isCloud ? 2.0 + Math.random() * 0.55 : 1.7 + Math.random() * 0.45).toFixed(2);
      const delay = `${i * 12}ms`;

      outer.style.setProperty("--bx", `${burstX.toFixed(1)}cqw`);
      outer.style.setProperty("--rain-dur", `${dur}s`);
      outer.style.animationDelay = delay;

      inner.style.setProperty("--by", `${burstY.toFixed(1)}cqw`);
      inner.style.setProperty("--end-y", endY);
      inner.style.setProperty("--rain-dur", `${dur}s`);
      inner.style.animationDelay = delay;

      outer.appendChild(inner);
      particlesEl.appendChild(outer);
      setTimeout(() => outer.remove(), 2800);
    }
  }

  function playPopCycle(side, isCloud = false) {
    const isLeft = side === "left";
    const swatted = () => (isLeft ? leftSwatted : rightSwatted);
    const img = isLeft ? giverLeftImg : giverRightImg;
    const prefix = isLeft ? "guy" : "girl";
    const origin = isLeft ? "15cqw" : "85cqw";
    const dir = isLeft ? 1 : -1;

    if (swatted()) return;
    const baseSprite = resolvedSprites[`${prefix}-pop1`];
    img.src = baseSprite;
    schedule(() => {
      if (!swatted()) img.src = resolvedSprites[`${prefix}-pop2`] || baseSprite;
    }, 160);
    schedule(() => {
      if (!swatted()) {
        img.src = resolvedSprites[`${prefix}-pop3`] || baseSprite;
        spawnConfettiBurst(origin, dir, isCloud);
        if (isLeft || leftSwatted) playPopperSfx();
      }
    }, 340);
    schedule(() => {
      if (!swatted()) img.src = resolvedSprites[`${prefix}-pop4`] || baseSprite;
    }, 640);
    schedule(() => {
      if (!swatted()) img.src = baseSprite;
    }, 980);
  }

  function spawnActivePopperBursts(isCloud = false) {
    if (!leftSwatted) playPopCycle("left", isCloud);
    if (!rightSwatted) playPopCycle("right", isCloud);
  }

  function swatGiver(side) {
    const isLeft = side === "left";
    const el = isLeft ? giverLeftEl : giverRightEl;
    if (!el.classList.contains("swattable")) return;
    if (isLeft && leftSwatted) return;
    if (!isLeft && rightSwatted) return;

    if (isLeft) leftSwatted = true;
    else rightSwatted = true;

    unlockAudio();
    playSwatSfx();
    el.classList.remove("swattable", "cloud-hover");
    el.classList.add(isLeft ? "swatted-left" : "swatted-right");
    schedule(() => {
      el.hidden = true;
      const rz = isLeft ? respawnLeftEl : respawnRightEl;
      const isCloud = entranceMode === "clouds";
      rz.style.bottom = isCloud ? "74cqw" : "22cqw";
      rz.style.left = isLeft
        ? (isCloud ? "4cqw" : "3cqw")
        : (isCloud ? "calc(100% - var(--actor-w) - 4cqw)" : "calc(100% - var(--actor-w) - 3cqw)");
      rz.hidden = false;
    }, 560);

    if (leftSwatted && rightSwatted && confettiRainInterval) {
      clearInterval(confettiRainInterval);
      confettiRainInterval = null;
    }
  }

  function respawnGiver(side) {
    const isLeft = side === "left";
    const el = isLeft ? giverLeftEl : giverRightEl;
    const img = isLeft ? giverLeftImg : giverRightImg;
    const rz = isLeft ? respawnLeftEl : respawnRightEl;
    const isCloud = entranceMode === "clouds";

    if (isLeft && !leftSwatted) return;
    if (!isLeft && !rightSwatted) return;

    if (isLeft) leftSwatted = false;
    else rightSwatted = false;

    rz.hidden = true;
    el.style.transition = "none";
    el.classList.remove("swatted-left", "swatted-right", "swattable", "cloud-hover");
    el.style.left = isLeft
      ? (isCloud ? "4cqw" : "3cqw")
      : (isCloud ? "calc(100% - var(--actor-w) - 4cqw)" : "calc(100% - var(--actor-w) - 3cqw)");
    el.style.bottom = "108cqw";
    el.classList.toggle("has-cloud", isCloud);
    img.src = resolvedSprites[isLeft ? "guy-pop1" : "girl-pop1"] || GIVER_SVGS[isLeft ? "giver1-pop" : "giver2-pop"];
    el.hidden = false;

    void el.offsetWidth;
    el.style.transition = "";
    el.style.bottom = isCloud ? "74cqw" : "22cqw";

    schedule(() => {
      el.classList.add("swattable");
      if (isCloud) el.classList.add("cloud-hover");
      playPopperSfx();
      spawnConfettiBurst(isLeft ? "15cqw" : "85cqw", isLeft ? 1 : -1, isCloud);
      if (!confettiRainInterval) {
        confettiRainInterval = setInterval(() => spawnActivePopperBursts(isCloud), 2200);
      }
    }, 950);
  }

  function showFinalPose() {
    groomEl.hidden = true;
    brideEl.hidden = true;
    dogEl.hidden = true;
    finalPoseEl.hidden = false;
  }

  function hideFinalPose() {
    finalPoseEl.hidden = true;
    groomEl.hidden = false;
    brideEl.hidden = false;
    dogEl.hidden = false;
  }

  function onCouplePointerDown(e) {
    if (!groomEl.classList.contains("kissable")) return;
    e.preventDefault();
    if (finalPoseTimer) {
      clearTimeout(finalPoseTimer);
      finalPoseTimer = null;
    }
    if (isHoldingCouple) return;
    isHoldingCouple = true;
    couplePressStart = Date.now();
    unlockAudio();
    playKissSfx();
    for (let i = 0; i < 3; i++) {
      schedule(spawnParticle, i * 90);
    }
    showFinalPose();
  }

  function onCouplePointerUp() {
    if (!isHoldingCouple) return;
    isHoldingCouple = false;
    const elapsed = Date.now() - couplePressStart;
    if (elapsed >= 250) {
      hideFinalPose();
    } else {
      finalPoseTimer = setTimeout(() => {
        finalPoseTimer = null;
        hideFinalPose();
      }, Math.max(0, 1000 - elapsed));
    }
  }

  function resetScene() {
    clearAllTimers();

    groomEl.style.transition = "none";
    brideEl.style.transition = "none";
    giverLeftEl.style.transition = "none";
    giverRightEl.style.transition = "none";

    groomEl.classList.remove("step-transition", "flash", "kissable", "jump-tall");
    brideEl.classList.remove("step-transition", "flash", "dress-wide", "kissable");
    dogEl.classList.remove("kissable");
    groomEl.hidden = false;
    brideEl.hidden = false;
    finalPoseEl.hidden = true;

    // Sprites face LEFT by default: flip groom (walking right), keep bride unflipped (walking left)
    groomEl.classList.add("flipped");
    brideEl.classList.remove("flipped");

    groomEl.style.left = "calc(var(--actor-w) * -1.2)";
    groomEl.style.bottom = "22cqw";
    brideEl.style.left = "calc(100% + 16px)";
    brideEl.style.bottom = "22cqw";

    setSprite(groomImg, "groom-idle");
    setSprite(brideImg, "bride-idle");

    giverLeftEl.hidden = true;
    giverRightEl.hidden = true;
    respawnLeftEl.hidden = true;
    respawnRightEl.hidden = true;
    giverLeftEl.classList.remove("cloud-hover", "has-cloud", "swattable", "swatted-left", "swatted-right");
    giverRightEl.classList.remove("cloud-hover", "has-cloud", "swattable", "swatted-left", "swatted-right");
    leftSwatted = false;
    rightSwatted = false;
    isHoldingCouple = false;
    giverLeftEl.classList.add("flipped");
    giverRightEl.classList.remove("flipped");
    giverLeftImg.src = resolvedSprites["guy-pop1"] || GIVER_SVGS["giver1-walk1"];
    giverRightImg.src = resolvedSprites["girl-pop1"] || GIVER_SVGS["giver2-walk1"];

    qBlockEl.classList.remove("used", "bonk");
    ringEl.classList.remove("pop", "fall", "absorbed");
    dogEl.hidden = true;
    bannerEl.classList.remove("show");
    particlesEl.innerHTML = "";
    finaleActions.hidden = true;

    void groomEl.offsetWidth;
    groomEl.style.transition = "";
    brideEl.style.transition = "";
    giverLeftEl.style.transition = "";
    giverRightEl.style.transition = "";
  }

  function runSequence() {
    resetScene();
    entranceMode = Math.random() < 0.5 ? "sides" : "clouds";

    // 0.0s - 2.8s: Walk toward center beneath ? block
    let walkIdx = 0;
    groomEl.style.left = "calc(50% - var(--actor-w) * 0.5)";
    brideEl.style.left = "calc(50% + var(--actor-w) * 0.45)";

    setSprite(groomImg, `groom-${WALK_FRAMES[0]}`);
    setSprite(brideImg, `bride-${WALK_FRAMES[0]}`);

    walkInterval = setInterval(() => {
      walkIdx = (walkIdx + 1) % WALK_FRAMES.length;
      const frame = WALK_FRAMES[walkIdx];
      setSprite(groomImg, `groom-${frame}`);
      setSprite(brideImg, `bride-${frame}`);
      if (walkIdx === 0 || walkIdx === 2) {
        playStepSfx(walkIdx === 2);
      }
    }, 160);

    schedule(() => {
      if (walkInterval) {
        clearInterval(walkInterval);
        walkInterval = null;
      }
      setSprite(groomImg, "groom-idle");
      setSprite(brideImg, "bride-idle");
    }, 2800);

    // 2.80s - 3.48s: 5-frame Mario punch-up jump & bonk ? block
    schedule(() => {
      groomEl.classList.add("jump-tall");
      setSprite(groomImg, "groom-jump1");
    }, 2800);

    schedule(() => {
      setSprite(groomImg, "groom-jump2");
      groomEl.style.bottom = "36cqw";
      playJumpSfx();
    }, 2940);

    schedule(() => {
      setSprite(groomImg, "groom-jump3");
      groomEl.style.bottom = "43cqw";
    }, 3060);

    schedule(() => {
      qBlockEl.classList.add("bonk", "used");
      ringEl.classList.add("pop");
      playCoinSfx();
    }, 3140);

    schedule(() => {
      setSprite(groomImg, "groom-jump4");
      groomEl.style.bottom = "28cqw";
    }, 3240);

    schedule(() => {
      setSprite(groomImg, "groom-jump5");
      groomEl.style.bottom = "22cqw";
    }, 3360);

    schedule(() => {
      groomEl.classList.remove("jump-tall");
      setSprite(groomImg, "groom-idle");
    }, 3480);

    // 3.45s: Step closer together at center
    schedule(() => {
      groomEl.classList.add("step-transition");
      brideEl.classList.add("step-transition");
      groomEl.style.left = "calc(50% - var(--actor-w) * 0.96)";
      brideEl.style.left = "calc(50% - var(--actor-w) * 0.04)";
    }, 3450);

    // 3.70s: Puppy falls down to the couple
    schedule(() => {
      ringEl.classList.remove("pop");
      ringEl.classList.add("fall");
    }, 3700);

    // 4.35s - 5.05s: Puppy touches them -> disappears like a power-up + strobe flash + wedding fanfare
    schedule(() => {
      ringEl.classList.add("absorbed");
      groomEl.classList.add("flash");
      brideEl.classList.add("flash");
      playFanfareSfx();
    }, 4350);

    // 5.05s+: Wedding attire, 16-bit hearts/sparkles, RPG parchment banner
    schedule(() => {
      groomEl.classList.remove("flash");
      brideEl.classList.remove("flash");
      brideEl.classList.add("dress-wide");
      brideEl.style.left = "calc(50% - var(--actor-w) * 0.12)";
      setSprite(groomImg, "groom-tux");
      setSprite(brideImg, "bride-dress-2");
      dogEl.hidden = false;
      groomEl.classList.add("kissable");
      brideEl.classList.add("kissable");
      dogEl.classList.add("kissable");

      bannerEl.classList.add("show");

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

      // 5.30s+: Gift-givers enter (Side Walk-In vs Cloud Drop) and pop party poppers
      schedule(() => {
        giverLeftEl.hidden = false;
        giverRightEl.hidden = false;

        if (entranceMode === "clouds") {
          giverLeftEl.style.transition = "none";
          giverRightEl.style.transition = "none";
          giverLeftEl.style.left = "4cqw";
          giverLeftEl.style.bottom = "108cqw";
          giverRightEl.style.left = "calc(100% - var(--actor-w) - 4cqw)";
          giverRightEl.style.bottom = "108cqw";
          giverLeftEl.classList.add("has-cloud");
          giverRightEl.classList.add("has-cloud");
          void giverLeftEl.offsetWidth;
          giverLeftEl.style.transition = "";
          giverRightEl.style.transition = "";

          giverLeftEl.style.bottom = "74cqw";
          giverRightEl.style.bottom = "74cqw";

          schedule(() => {
            giverLeftEl.classList.add("cloud-hover", "swattable");
            giverRightEl.classList.add("cloud-hover", "swattable");
            giverLeftImg.src = resolvedSprites["guy-pop1"];
            giverRightImg.src = resolvedSprites["girl-pop1"];
            spawnActivePopperBursts(true);
            confettiRainInterval = setInterval(() => spawnActivePopperBursts(true), 2200);
            finaleActions.hidden = false;
          }, 950);
        } else {
          giverLeftEl.style.transition = "none";
          giverRightEl.style.transition = "none";
          giverLeftEl.classList.remove("has-cloud");
          giverRightEl.classList.remove("has-cloud");
          giverLeftEl.style.left = "calc(var(--actor-w) * -1.2)";
          giverLeftEl.style.bottom = "22cqw";
          giverRightEl.style.left = "calc(100% + 16px)";
          giverRightEl.style.bottom = "22cqw";
          void giverLeftEl.offsetWidth;
          giverLeftEl.style.transition = "";
          giverRightEl.style.transition = "";

          let gBob = 0;
          let gStepAlt = false;
          giverLeftImg.src = resolvedSprites["guy-pop1"] || GIVER_SVGS["giver1-walk1"];
          giverRightImg.src = resolvedSprites["girl-pop1"] || GIVER_SVGS["giver2-walk1"];
          giverWalkInterval = setInterval(() => {
            gBob = 1 - gBob;
            giverLeftEl.style.bottom = gBob === 0 ? "22cqw" : "23cqw";
            giverRightEl.style.bottom = gBob === 0 ? "22cqw" : "23cqw";
            if (gBob === 0) {
              gStepAlt = !gStepAlt;
              playStepSfx(gStepAlt);
            }
          }, 160);

          giverLeftEl.style.left = "3cqw";
          giverRightEl.style.left = "calc(100% - var(--actor-w) - 3cqw)";

          schedule(() => {
            if (giverWalkInterval) {
              clearInterval(giverWalkInterval);
              giverWalkInterval = null;
            }
            giverLeftEl.style.bottom = "22cqw";
            giverRightEl.style.bottom = "22cqw";
            giverLeftEl.classList.add("swattable");
            giverRightEl.classList.add("swattable");
            giverLeftImg.src = resolvedSprites["guy-pop1"];
            giverRightImg.src = resolvedSprites["girl-pop1"];
            spawnActivePopperBursts(false);
            confettiRainInterval = setInterval(() => spawnActivePopperBursts(false), 2200);
            finaleActions.hidden = false;
          }, 1050);
        }
      }, 250);
    }, 5050);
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
  giverLeftEl.addEventListener("click", () => swatGiver("left"));
  giverRightEl.addEventListener("click", () => swatGiver("right"));
  respawnLeftEl.addEventListener("click", () => respawnGiver("left"));
  respawnRightEl.addEventListener("click", () => respawnGiver("right"));

  for (const el of [groomEl, brideEl, dogEl, finalPoseEl]) {
    el.addEventListener("pointerdown", onCouplePointerDown);
  }
  window.addEventListener("pointerup", onCouplePointerUp);
  window.addEventListener("pointercancel", onCouplePointerUp);
  replayBtn.addEventListener("click", () => {
    unlockAudio();
    runSequence();
  });
})();
