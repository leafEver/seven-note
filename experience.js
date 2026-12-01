const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const ui = {
  begin: $("#beginButton"),
  opening: $("#opening"),
  story: $("#story"),
  result: $("#result"),
  chapterIndex: $("#chapterIndex"),
  chapterTitle: $("#chapterTitle"),
  objective: $("#sceneObjective"),
  soundToggle: $("#soundToggle"),
  soundLabel: $("#soundLabel"),
  masters: $$(".master-card"),
  listenNote: $("#listenNote"),
  visualCompare: $("#visualCompareButton"),
  waveDialog: $("#waveDialog"),
  closeWave: $("#closeWave"),
  waveFeedback: $("#waveFeedback"),
  waveContinue: $("#waveContinue"),
  waveOptions: $$("[data-wave]"),
  guide: $("#guideButton"),
  guideDialog: $("#guideDialog"),
  closeGuide: $("#closeGuide"),
  clueDialog: $("#clueDialog"),
  closeClue: $("#closeClue"),
  closeClueAction: $("#closeClueAction"),
  clueArtwork: $("#clueArtwork"),
  clueSource: $("#clueSource"),
  clueTitleDialog: $("#clueTitle"),
  clueDescription: $("#clueDescription"),
  compare: $("#compareButton"),
  voiceReveal: $("#voiceReveal"),
  toScene: $("#toSceneButton"),
  listenStage: $("#listenStage"),
  corridorStage: $("#corridorStage"),
  deductionStage: $("#deductionStage"),
  evidenceStage: $("#evidenceStage"),
  sceneProgress: $("#sceneProgress"),
  clueSheet: $("#clueSheet"),
  toEvidence: $("#toEvidenceButton"),
  deductionTag: $("#deductionTag"),
  deductionQuestion: $("#deductionQuestion"),
  deductionOptions: $("#deductionOptions"),
  deductionFeedback: $("#deductionFeedback"),
  deductionFeedbackText: $("#deductionFeedbackText"),
  deductionNext: $("#deductionNext"),
  suspects: $("#suspectRow"),
  testimony: $("#suspectTestimony"),
  motives: $("#motiveRow"),
  clueThread: $("#clueThread"),
  evidenceDetail: $("#evidenceDetail"),
  selectedCount: $("#selectedCount"),
  judge: $("#judgeButton"),
  score: $("#scoreValue"),
  resultTitle: $("#resultTitle"),
  resultSummary: $("#resultSummary"),
  breakdown: $("#resultBreakdown"),
  truth: $("#truthText"),
  report: $("#reportButton"),
  reportOutput: $("#reportOutput"),
  replay: $("#replayButton"),
  classic: $("#classicButton"),
  homeLink: $("#homeLink"),
  toast: $("#toast"),
};

const portraits = {
  lin: "assets/portrait-lin.svg",
  zhou: "assets/portrait-zhou.svg",
  su: "assets/portrait-su.svg",
  xu: "assets/portrait-xu.svg",
};

const clueIcons = {
  "access-log": '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="3" width="16" height="26" rx="2"/><path d="M18 15h4"/><circle cx="11" cy="9" r="1"/></svg>',
  "private-chat": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 6h17v12H11l-7 5z"/><path d="M12 13h10v10H13l-5 4v-4H4V11"/></svg>',
  "upload-log": '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="7" width="20" height="14" rx="2"/><path d="M3 25h26M16 19v-9M12 14l4-4 4 4"/></svg>',
  "live-video": '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="9" r="3"/><path d="M16 12v9M11 16h10M8 27c1-5 4-7 8-7s7 2 8 7"/><path d="M5 6l4 4M27 6l-4 4"/></svg>',
  "voice-memo": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 18v-4M8 23V9M12 26V6M16 21V11M20 25V7M24 19v-6M28 16v0"/></svg>',
  "file-diff": '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="5" width="11" height="22" rx="2"/><rect x="18" y="5" width="11" height="22" rx="2"/><path d="M7 12h4M7 17h4M22 12h4M22 19h4"/></svg>',
};

const clueVisuals = {
  "access-log": `
    <div class="visual-record access-visual">
      <div class="door-scanner"><i></i><span>LC-03</span></div>
      <div class="access-stamp"><small>21:12:06</small><b>STUDIO A</b><em>ACCESS GRANTED</em></div>
      <div class="camera-slash">监控画面：无人经过</div>
    </div>`,
  "private-chat": `
    <div class="visual-record chat-visual">
      <div class="phone-shell">
        <span class="phone-notch"></span>
        <div class="chat-line left"><small>20:52 · L.C.</small><p>门卡在左边，你自己拿。</p></div>
        <div class="chat-line right"><small>Z.X.</small><p>明白。</p></div>
        <div class="chat-typing"><i></i><i></i><i></i></div>
      </div>
    </div>`,
  "upload-log": `
    <div class="visual-record upload-visual">
      <div class="laptop-shell">
        <div class="upload-screen">
          <div><span>SESSION</span><b>ZX02</b></div>
          <div><span>ACCOUNT</span><b>Z.X.</b></div>
          <div class="upload-file"><i>↑</i><span>master_v7_demo.wav</span></div>
          <div class="upload-time">21:16:42 · UPLOAD COMPLETE</div>
        </div>
        <span class="laptop-base"></span>
      </div>
    </div>`,
  "live-video": `
    <div class="visual-record video-visual">
      <div class="video-frame">
        <span class="stage-beam beam-one"></span><span class="stage-beam beam-two"></span>
        <span class="drummer"></span>
        <div class="video-label"><i></i> LIVE <time>21:16</time></div>
      </div>
    </div>`,
  "voice-memo": `
    <div class="visual-record voice-visual">
      <div class="voice-orb"><i></i></div>
      <div class="seven-wave">
        <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
      </div>
      <div class="voice-meta"><small>21:14:09</small><b>VOICE SYNC / Z.X.</b></div>
    </div>`,
  "file-diff": `
    <div class="visual-record diff-visual">
      <div class="file-panel before"><small>A 版</small><b>作曲：许眠</b><span>7 个音</span></div>
      <div class="diff-arrow">≠</div>
      <div class="file-panel after"><small>B 版</small><b>作曲：回声乐队</b><span>14 个音</span></div>
    </div>`,
};

const hotspotObjects = [
  { id: "access-log", label: "门禁记录", icon: "⌁" },
  { id: "private-chat", label: "手机私聊", icon: "▤" },
  { id: "upload-log", label: "工作电脑", icon: "▣" },
  { id: "live-video", label: "直播画面", icon: "◉" },
];

const state = {
  data: null,
  stage: 1,
  playedMasters: new Set(),
  currentMaster: null,
  previewBus: null,
  previewFrame: null,
  previewMarkTimer: null,
  previewEndTimer: null,
  previewStartedAt: 0,
  discovered: new Set(),
  hotspots: new Set(),
  solvedDeductions: new Set(),
  deductionIndex: 0,
  evidence: [],
  culprit: "",
  motive: "",
  result: null,
  answer: null,
  audioContext: null,
  masterGain: null,
  noiseBuffer: null,
  soundEnabled: true,
  compareTimer: null,
  comparePending: false,
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function ensureAudio() {
  if (!window.AudioContext && !window.webkitAudioContext) return null;
  if (!state.audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    state.audioContext = new AudioCtx();
    state.masterGain = state.audioContext.createGain();
    state.masterGain.gain.value = state.soundEnabled ? 0.2 : 0;
    state.masterGain.connect(state.audioContext.destination);
  }
  if (state.audioContext.state === "suspended") state.audioContext.resume();
  return state.audioContext;
}

function tone(freq, duration = 0.22, type = "sine", delay = 0, volume = 0.12) {
  if (!state.soundEnabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(state.masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

async function boot() {
  try {
    const response = await fetch("game_data.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    renderSuspects();
    renderMotives();
    renderClueSheet();
    ui.begin.disabled = false;
  } catch (error) {
    showToast(`案件载入失败：${error.message}`);
    console.error(error);
  }
}

function begin() {
  ensureAudio();
  tone(110, 0.8, "sine", 0, 0.06);
  tone(164.81, 0.8, "triangle", 0.12, 0.04);
  ui.opening.classList.add("hidden");
  ui.story.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function compareTracks() {
  if (state.comparePending || state.playedMasters.size < 2) return;
  stopPreview();
  state.comparePending = true;
  ui.compare.disabled = true;
  ui.compare.textContent = "正在标记差异…";
  state.compareTimer = window.setTimeout(() => {
    state.discovered.add("voice-memo");
    state.discovered.add("file-diff");
    ui.voiceReveal.classList.remove("hidden");
    ui.compare.textContent = "差异已标记";
    state.comparePending = false;
    ui.voiceReveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 1350);
}

function setupMasterPlayers() {
  ui.masters.forEach((card) => {
    card.addEventListener("click", () => {
      const kind = card.dataset.master;
      if (state.currentMaster === kind && state.previewBus) {
        stopPreview();
      } else {
        playMasterPreview(kind);
      }
    });
  });
}

function setupWaveCompare() {
  const original = [];
  const anomaly = [];
  for (let index = 0; index < 42; index += 1) {
    const base = 24 + Math.round(Math.abs(Math.sin(index * 0.86)) * 42);
    original.push(base);
    const hot = index >= 16 && index <= 22;
    anomaly.push(hot ? 64 + (index - 16) * 5 : base);
  }
  $("#waveOriginal").innerHTML = original.map((height) => `<i style="height:${height}%"></i>`).join("");
  $("#waveAnomaly").innerHTML = anomaly.map((height, index) => `<i class="${index >= 16 && index <= 22 ? "hot" : ""}" style="height:${height}%"></i>`).join("");
}

function openWaveCompare() {
  ui.waveFeedback.textContent = "选一版提交。";
  ui.waveContinue.classList.add("hidden");
  ui.waveOptions.forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "wrong");
  });
  if (typeof ui.waveDialog.showModal === "function") ui.waveDialog.showModal();
  else ui.waveDialog.setAttribute("open", "");
}

function answerWave(button) {
  if (button.dataset.wave !== "anomaly") {
    button.classList.remove("wrong");
    void button.offsetWidth;
    button.classList.add("wrong");
    ui.waveFeedback.textContent = "再看一遍两版波形中间较窄、较高的峰。";
    return;
  }
  button.classList.add("correct");
  ui.waveOptions.forEach((item) => { item.disabled = true; });
  ui.waveFeedback.textContent = "差异已找到。即使听不到声音，也能继续调查。";
  ui.waveContinue.classList.remove("hidden");
  markMasterPlayed("original");
  markMasterPlayed("anomaly");
  tone(523.25, 0.32, "sine", 0, 0.07);
}

function createNoiseBuffer(ctx) {
  if (state.noiseBuffer) return state.noiseBuffer;
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 707;
  for (let index = 0; index < data.length; index += 1) {
    seed = (seed * 16807) % 2147483647;
    data[index] = (seed / 1073741823.5) - 1;
  }
  state.noiseBuffer = buffer;
  return buffer;
}

function pannedNode(ctx, node, pan, destination) {
  if (typeof ctx.createStereoPanner !== "function") {
    node.connect(destination);
    return;
  }
  const panner = ctx.createStereoPanner();
  panner.pan.value = pan;
  node.connect(panner);
  panner.connect(destination);
}

function schedulePad(ctx, bus, frequency, start, duration, volume = 0.026, pan = 0) {
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1450, start);
  filter.Q.value = 0.45;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.55);
  gain.gain.setValueAtTime(volume, start + duration - 0.55);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  filter.connect(gain);
  pannedNode(ctx, gain, pan, bus);
  [-4, 0, 4].forEach((detune) => {
    const oscillator = ctx.createOscillator();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    oscillator.connect(filter);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  });
}

function schedulePluck(ctx, bus, frequency, start, duration, volume = 0.055, pan = 0) {
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3100, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  filter.connect(gain);
  pannedNode(ctx, gain, pan, bus);
  [
    { ratio: 1, type: "triangle", level: 1 },
    { ratio: 2.01, type: "sine", level: 0.24 },
    { ratio: 3.02, type: "sine", level: 0.075 },
  ].forEach((voice) => {
    const oscillator = ctx.createOscillator();
    const voiceGain = ctx.createGain();
    oscillator.type = voice.type;
    oscillator.frequency.value = frequency * voice.ratio;
    voiceGain.gain.value = voice.level;
    oscillator.connect(voiceGain);
    voiceGain.connect(filter);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  });
}

function scheduleBass(ctx, bus, frequency, start, duration) {
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(0.052, start + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  filter.connect(gain);
  gain.connect(bus);
  const oscillator = ctx.createOscillator();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  oscillator.connect(filter);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function scheduleKick(ctx, bus, start, volume) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(115, start);
  oscillator.frequency.exponentialRampToValueAtTime(46, start + 0.16);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
  oscillator.connect(gain);
  gain.connect(bus);
  oscillator.start(start);
  oscillator.stop(start + 0.24);
}

function scheduleNoise(ctx, bus, start, volume, pan = 0) {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = createNoiseBuffer(ctx);
  filter.type = "bandpass";
  filter.frequency.value = 6800;
  filter.Q.value = 0.8;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.07);
  source.connect(filter);
  filter.connect(gain);
  pannedNode(ctx, gain, pan, bus);
  source.start(start);
  source.stop(start + 0.08);
}

function createPreviewBus(ctx) {
  const bus = ctx.createGain();
  const dry = ctx.createGain();
  const convolver = ctx.createConvolver();
  const wet = ctx.createGain();
  const length = Math.floor(ctx.sampleRate * 1.25);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < length; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / length) ** 3.4;
    }
  }
  dry.gain.value = 0.82;
  wet.gain.value = 0.18;
  convolver.buffer = impulse;
  bus.connect(dry);
  dry.connect(state.masterGain);
  bus.connect(convolver);
  convolver.connect(wet);
  wet.connect(state.masterGain);
  return bus;
}

function schedulePreviewMusic(ctx, bus, start, kind) {
  const chords = [
    [146.83, 174.61, 220.0, 293.66],
    [116.54, 146.83, 174.61, 233.08],
    [130.81, 174.61, 220.0, 261.63],
    [110.0, 130.81, 164.81, 220.0],
  ];
  const melody = [
    [0.72, 1.18, 293.66], [1.48, 0.94, 349.23], [2.22, 1.02, 440.0],
    [3.56, 0.98, 293.66], [4.3, 0.9, 349.23], [5.02, 1.18, 466.16],
    [6.64, 0.9, 261.63], [7.36, 0.94, 349.23], [8.08, 1.22, 440.0],
    [9.7, 0.92, 293.66], [10.42, 0.92, 329.63], [11.12, 0.68, 349.23],
  ];

  chords.forEach((notes, bar) => {
    const barStart = start + bar * 3;
    scheduleBass(ctx, bus, notes[0] / 2, barStart, 2.86);
    notes.forEach((frequency, index) => {
      schedulePad(ctx, bus, frequency, barStart, 2.9, 0.025, (index - 1.5) * 0.18);
    });
  });

  melody.forEach(([offset, duration, frequency], index) => {
    schedulePluck(ctx, bus, frequency, start + offset, duration, 0.058, index % 2 ? 0.22 : -0.22);
  });

  for (let beat = 0; beat < 16; beat += 1) {
    const beatStart = start + beat * 0.75;
    if ([0, 3, 4, 7, 8, 11, 12, 15].includes(beat)) {
      scheduleKick(ctx, bus, beatStart, beat % 8 === 0 ? 0.095 : 0.07);
    }
    scheduleNoise(ctx, bus, beatStart + 0.375, 0.010, beat % 2 ? -0.2 : 0.2);
  }

  if (kind === "anomaly") {
    const motif = [587.33, 659.25, 698.46, 783.99, 880.0, 932.33, 1046.5];
    [2.72, 7.2].forEach((offset) => {
      motif.forEach((frequency, index) => {
        schedulePluck(ctx, bus, frequency, start + offset + index * 0.205, 0.48, 0.095, 0.1);
      });
    });
  }
}

function playMasterPreview(kind) {
  stopPreview();
  const ctx = ensureAudio();
  if (!ctx) {
    showToast("当前浏览器无法启动声音。请换用 Safari、Chrome 或 Edge。");
    openWaveCompare();
    return;
  }
  const card = $(`[data-master="${kind}"]`);
  card.querySelector(".master-progress i").style.width = "0";
  let bus;
  try {
    bus = createPreviewBus(ctx);
    state.previewBus = bus;
    schedulePreviewMusic(ctx, bus, ctx.currentTime + 0.06, kind);
  } catch (error) {
    stopPreview();
    console.error(error);
    openWaveCompare();
    return;
  }
  state.currentMaster = kind;
  state.previewStartedAt = performance.now();
  ui.masters.forEach((item) => item.classList.remove("playing"));
  card.classList.add("playing");
  card.querySelector(".master-play").textContent = "Ⅱ";
  state.previewMarkTimer = window.setTimeout(() => markMasterPlayed(kind), 4200);
  state.previewEndTimer = window.setTimeout(() => {
    markMasterPlayed(kind);
    stopPreview();
    card.querySelector(".master-play").textContent = "↺";
    card.querySelector(".master-progress i").style.width = "100%";
  }, 12_150);

  const animate = () => {
    if (!state.previewBus) return;
    const elapsed = Math.min(12, (performance.now() - state.previewStartedAt) / 1000);
    card.querySelector(".master-progress i").style.width = `${(elapsed / 12) * 100}%`;
    if (elapsed < 12) state.previewFrame = window.requestAnimationFrame(animate);
  };
  state.previewFrame = window.requestAnimationFrame(animate);
}

function stopPreview() {
  window.cancelAnimationFrame(state.previewFrame);
  window.clearTimeout(state.previewMarkTimer);
  window.clearTimeout(state.previewEndTimer);
  state.previewFrame = null;
  state.previewMarkTimer = null;
  state.previewEndTimer = null;
  if (state.previewBus) {
    const bus = state.previewBus;
    const ctx = state.audioContext;
    bus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.025);
    window.setTimeout(() => bus.disconnect(), 120);
  }
  ui.masters.forEach((card) => {
    card.classList.remove("playing");
    card.querySelector(".master-play").textContent = "▶";
  });
  state.previewBus = null;
  state.currentMaster = null;
}

function markMasterPlayed(kind) {
  if (state.playedMasters.has(kind)) return;
  state.playedMasters.add(kind);
  $(`[data-master="${kind}"]`).classList.add("played");
  const remaining = 2 - state.playedMasters.size;
  if (remaining > 0) {
    ui.listenNote.textContent = "再听另一版。";
  } else {
    ui.compare.disabled = false;
    ui.compare.textContent = "我听到差异了";
    ui.listenNote.textContent = "确定后继续。也可以再听一次。";
  }
}

function goToScene() {
  stopPreview();
  ui.listenStage.classList.add("hidden");
  ui.corridorStage.classList.remove("hidden");
  state.stage = 2;
  ui.chapterIndex.textContent = "CHAPTER 02";
  ui.chapterTitle.textContent = "门卡背后的时间线";
  ui.objective.textContent = "目标：检查现场四件物证";
  setProgress(2);
  window.scrollTo({ top: 0, behavior: "smooth" });
  tone(196, 0.35, "sine", 0, 0.08);
}

function inspectClue(button) {
  const id = button.dataset.clue;
  if (!state.hotspots.has(id)) {
    state.hotspots.add(id);
    state.discovered.add(id);
    if (id === "upload-log") state.discovered.add("file-diff");
    button.classList.add("found");
    tone(392, 0.16, "sine", 0, 0.1);
    renderClueSheet();
  }
  updateSceneAction();
  openClue(id);
}

function renderClueSheet() {
  ui.clueSheet.innerHTML = `<div class="evidence-slots">${hotspotObjects.map((item) => {
    const found = state.hotspots.has(item.id);
    return `
      <button class="evidence-slot ${found ? "found" : "locked"}" type="button" data-clue="${item.id}" ${found ? "" : "disabled"}>
        <span class="slot-icon">${found ? clueIcons[item.id] : item.icon}</span>
        <span><b>${item.label}</b><small>${found ? "点击重新查看" : "尚未找到"}</small></span>
        <i>${found ? "✓" : "?"}</i>
      </button>
    `;
  }).join("")}</div>`;
  ui.clueSheet.querySelectorAll(".evidence-slot.found").forEach((button) => {
    button.addEventListener("click", () => openClue(button.dataset.clue));
  });
}

function openClue(id) {
  const clue = state.data.clues.find((item) => item.id === id);
  if (!clue) return;
  ui.clueArtwork.innerHTML = clueVisuals[id] || "";
  ui.clueSource.textContent = `${clue.time} · ${clue.source}`;
  ui.clueTitleDialog.textContent = clue.title;
  ui.clueDescription.textContent = clue.content;
  if (typeof ui.clueDialog.showModal === "function") ui.clueDialog.showModal();
  else ui.clueDialog.setAttribute("open", "");
}

function updateSceneAction() {
  const remaining = 4 - state.hotspots.size;
  ui.sceneProgress.textContent = `${state.hotspots.size} / 4`;
  ui.toEvidence.disabled = remaining > 0;
  ui.toEvidence.textContent = remaining > 0
    ? `还需检查 ${remaining} 处物证`
    : "把线索钉上证据板";
}

function goToEvidence() {
  ui.deductionStage.classList.add("hidden");
  ui.corridorStage.classList.add("hidden");
  ui.evidenceStage.classList.remove("hidden");
  state.stage = 3;
  ui.chapterIndex.textContent = "CHAPTER 03";
  ui.chapterTitle.textContent = "把红色棉线连到真相";
  ui.objective.textContent = "目标：指出凶手、动机，并选出三条关键证据";
  setProgress(3);
  renderClueThread();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startDeduction() {
  ui.corridorStage.classList.add("hidden");
  ui.deductionStage.classList.remove("hidden");
  state.deductionIndex = 0;
  state.solvedDeductions.clear();
  ui.chapterIndex.textContent = "CHAPTER 03";
  ui.chapterTitle.textContent = "把记录变成推理";
  ui.objective.textContent = "目标：把时间、人物和设备对应起来";
  setProgress(3);
  renderDeduction();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderDeduction() {
  const deduction = state.data.deductions[state.deductionIndex];
  ui.deductionTag.textContent = `${deduction.tag} · ${state.deductionIndex + 1} / ${state.data.deductions.length}`;
  ui.deductionQuestion.textContent = deduction.question;
  ui.deductionOptions.innerHTML = deduction.options.map((option) => `
    <button class="deduction-option" type="button" data-answer="${option.id}">
      ${escapeHtml(option.label)}
    </button>
  `).join("");
  ui.deductionOptions.querySelectorAll(".deduction-option").forEach((button) => {
    button.addEventListener("click", () => answerDeduction(button, deduction));
  });
  $$(".deduction-progress i").forEach((bar, index) => {
    bar.classList.toggle("active", index <= state.deductionIndex);
  });
  ui.deductionFeedback.classList.add("hidden");
  ui.deductionFeedbackText.textContent = "";
}

function answerDeduction(button, deduction) {
  if (button.classList.contains("correct")) return;
  if (button.dataset.answer !== deduction.correct) {
    button.classList.remove("wrong");
    void button.offsetWidth;
    button.classList.add("wrong");
    ui.deductionFeedbackText.textContent = "这条推理解释不通。再看一遍已经找到的物证。";
    ui.deductionFeedback.classList.remove("hidden");
    tone(155, 0.16, "triangle", 0, 0.07);
    return;
  }
  button.classList.add("correct");
  state.solvedDeductions.add(deduction.id);
  ui.deductionOptions.querySelectorAll(".deduction-option").forEach((item) => {
    item.disabled = true;
  });
  ui.deductionFeedbackText.textContent = "这条推理已记录。";
  ui.deductionFeedback.classList.remove("hidden");
  const isLast = state.deductionIndex === state.data.deductions.length - 1;
  ui.deductionNext.textContent = isLast ? "带着结论去证据板 →" : "记录这条推理 →";
  tone(523.25, 0.42, "sine", 0, 0.09);
  tone(659.25, 0.5, "sine", 0.11, 0.07);
}

function nextDeduction() {
  const isLast = state.deductionIndex === state.data.deductions.length - 1;
  if (!state.solvedDeductions.has(state.data.deductions[state.deductionIndex].id)) return;
  if (isLast) {
    goToEvidence();
    return;
  }
  state.deductionIndex += 1;
  renderDeduction();
}

function renderSuspects() {
  ui.suspects.innerHTML = state.data.suspects.map((person) => `
    <button class="suspect-card" type="button" data-culprit="${person.id}">
      <img class="suspect-portrait" src="${portraits[person.id]}" alt="">
      <span class="suspect-initial">${escapeHtml(person.name[0])}</span>
      <b>${escapeHtml(person.name)}</b>
      <small>${escapeHtml(person.code || "")} · ${escapeHtml(person.role)}</small>
    </button>
  `).join("");
  ui.suspects.querySelectorAll(".suspect-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.culprit = button.dataset.culprit;
      ui.suspects.querySelectorAll(".suspect-card").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
      const person = state.data.suspects.find((item) => item.id === state.culprit);
      ui.testimony.textContent = `${person.name}（${person.code}）证词：${person.statement}`;
      updateVerdictUi();
      tone(220, 0.14, "triangle", 0, 0.08);
    });
  });
}

function renderMotives() {
  ui.motives.innerHTML = state.data.motive.options.map((option) => `
    <button class="motive-choice" type="button" data-motive="${option.id}">
      ${escapeHtml(option.label)}
    </button>
  `).join("");
  ui.motives.querySelectorAll(".motive-choice").forEach((button) => {
    button.addEventListener("click", () => {
      state.motive = button.dataset.motive;
      ui.motives.querySelectorAll(".motive-choice").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
      updateVerdictUi();
      tone(261.63, 0.14, "sine", 0, 0.08);
    });
  });
}

function renderClueThread() {
  const clues = state.data.clues.filter((clue) => state.discovered.has(clue.id));
  ui.clueThread.innerHTML = clues.map((clue) => `
    <button class="thread-clue" type="button" data-clue="${clue.id}" aria-pressed="false">
      <span class="clue-heading">
        <span class="clue-icon">${clueIcons[clue.id] || ""}</span>
        <span class="clue-title-wrap">
          <small>${escapeHtml(clue.time)} · ${escapeHtml(clue.source)}</small>
          <b>${escapeHtml(clue.title)}</b>
        </span>
      </span>
    </button>
  `).join("");
  ui.clueThread.querySelectorAll(".thread-clue").forEach((button) => {
    button.addEventListener("click", () => toggleEvidence(button));
  });
}

function toggleEvidence(button) {
  const id = button.dataset.clue;
  const clue = state.data.clues.find((item) => item.id === id);
  ui.evidenceDetail.textContent = `${clue.title}：${clue.content}`;
  if (state.evidence.includes(id)) {
    state.evidence = state.evidence.filter((item) => item !== id);
  } else if (state.evidence.length >= 3) {
    showToast("证据板只允许钉三张卡片。先取消一张再换。");
    return;
  } else {
    state.evidence.push(id);
    tone(329.63, 0.13, "triangle", 0, 0.08);
  }
  updateVerdictUi();
}

function updateVerdictUi() {
  ui.clueThread.querySelectorAll(".thread-clue").forEach((button) => {
    const selected = state.evidence.includes(button.dataset.clue);
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  ui.selectedCount.textContent = state.evidence.length;
  ui.judge.disabled = !(state.culprit && state.motive && state.evidence.length === 3);
}

async function submitCase() {
  if (ui.judge.disabled) return;
  ui.judge.disabled = true;
  const answer = {
    culprit: state.culprit,
    motive: state.motive,
    evidence: [...state.evidence],
  };
  state.answer = answer;
  try {
    const response = await fetch("api/judge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answer),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.result = (await response.json()).result;
  } catch (error) {
    state.result = localJudge(answer);
    showToast("当前为静态展示模式，已使用浏览器内的同一套判定规则。");
    console.error(error);
  }
  renderResult();
}

async function generateReport() {
  if (!state.answer) return;
  ui.report.disabled = true;
  ui.report.textContent = "正在整理证据…";
  ui.reportOutput.classList.add("hidden");
  try {
    const response = await fetch("api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.answer),
    });
    const payload = await response.json();
    if (!response.ok || !payload.report) {
      throw new Error(payload.error || "AI 结案手记暂不可用。");
    }
    ui.reportOutput.textContent = payload.report;
    ui.reportOutput.classList.remove("hidden");
    ui.report.textContent = "重新生成";
  } catch (error) {
    ui.reportOutput.textContent = `${error.message} 代码判定和分数仍然有效。`;
    ui.reportOutput.classList.remove("hidden");
    ui.report.textContent = "再次尝试";
    console.error(error);
  } finally {
    ui.report.disabled = false;
  }
}

function localJudge(answer) {
  const data = state.data;
  const required = new Set(data.evidence.required);
  const submitted = new Set(answer.evidence);
  const hits = [...submitted].filter((id) => required.has(id));
  const missing = [...required].filter((id) => !submitted.has(id));
  const extras = [...submitted].filter((id) => !required.has(id));
  const culpritOk = answer.culprit === data.culprit.correct;
  const motiveOk = answer.motive === data.motive.correct;
  const evidencePoints = Math.max(0, Math.round(40 * Math.max(0, (hits.length - extras.length * 0.5) / required.size)));
  const score = (culpritOk ? 35 : 0) + (motiveOk ? 25 : 0) + evidencePoints;
  const culprit = data.suspects.find((item) => item.id === data.culprit.correct);
  const motive = data.motive.options.find((item) => item.id === data.motive.correct);
  const titleById = Object.fromEntries(data.clues.map((item) => [item.id, item.title]));
  return {
    score,
    grade: score === 100 ? "S · 真相还原者" : score >= 75 ? "A · 趋近真相" : score >= 50 ? "B · 线索有缺口" : "C · 重新梳理",
    passed: score === 100,
    culprit: { correct: culpritOk, name: culprit.name, points: culpritOk ? 35 : 0 },
    motive: { correct: motiveOk, label: motive.label, points: motiveOk ? 25 : 0 },
    evidence: {
      points: evidencePoints,
      missing_titles: missing.map((id) => titleById[id]),
      extra_titles: extras.map((id) => titleById[id]),
    },
    truth: data.truth,
  };
}

function renderResult() {
  const result = state.result;
  ui.story.classList.add("hidden");
  ui.result.classList.remove("hidden");
  ui.score.textContent = result.score;
  ui.resultTitle.textContent = result.grade;
  ui.resultSummary.textContent = result.passed
    ? "你不仅找对了人，也让门卡、设备和语音在同一张证据板上闭合。"
    : "真相已经核验。结果页会指出哪一段证据链还缺少连接。";
  const evidenceText = [
    ...(result.evidence.missing_titles || []).map((item) => `缺少：${item}`),
    ...(result.evidence.extra_titles || []).map((item) => `干扰：${item}`),
  ].join("；") || "三条关键证据全部命中";
  ui.breakdown.innerHTML = `
    <article class="result-item"><span>WHO · ${result.culprit.correct ? "命中" : "偏离"}</span><b>${result.culprit.points} / 35</b><p>真凶：${escapeHtml(result.culprit.name)}</p></article>
    <article class="result-item"><span>WHY · ${result.motive.correct ? "命中" : "偏离"}</span><b>${result.motive.points} / 25</b><p>动机：${escapeHtml(result.motive.label)}</p></article>
    <article class="result-item"><span>PROOF · ${result.evidence.points} 分</span><b>${result.evidence.points} / 40</b><p>${escapeHtml(evidenceText)}</p></article>
  `;
  ui.truth.textContent = result.truth;
  setProgress(3);
  playEndingChord(result.passed);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function playEndingChord(success) {
  const notes = success ? [261.63, 329.63, 392, 523.25, 659.25] : [220, 261.63, 329.63, 392];
  notes.forEach((note, index) => tone(note, 1.5, "sine", index * 0.16, 0.08));
}

function reset() {
  window.clearTimeout(state.compareTimer);
  state.compareTimer = null;
  state.comparePending = false;
  stopPreview();
  state.stage = 1;
  state.playedMasters.clear();
  state.discovered.clear();
  state.hotspots.clear();
  state.solvedDeductions.clear();
  state.deductionIndex = 0;
  state.evidence = [];
  state.culprit = "";
  state.motive = "";
  state.result = null;
  state.answer = null;
  ui.voiceReveal.classList.add("hidden");
  ui.compare.disabled = true;
  ui.compare.textContent = "先听完 A 和 B";
  ui.compare.classList.remove("ready");
  ui.report.disabled = false;
  ui.report.textContent = "生成结案手记";
  ui.reportOutput.classList.add("hidden");
  ui.reportOutput.textContent = "";
  if (ui.waveDialog.open) ui.waveDialog.close();
  ui.masters.forEach((card) => {
    card.classList.remove("playing", "played");
    card.querySelector(".master-play").textContent = "▶";
    card.querySelector(".master-progress i").style.width = "0";
  });
  ui.listenNote.textContent = "先听 A，再听 B。";
  ui.toEvidence.disabled = true;
  ui.sceneProgress.textContent = "0 / 4";
  ui.toEvidence.textContent = "还需检查 4 处物证";
  renderClueSheet();
  $$(".hotspot").forEach((item) => item.classList.remove("found"));
  $$(".suspect-card, .motive-choice, .thread-clue").forEach((item) => item.classList.remove("selected"));
  ui.testimony.textContent = "点一张人物卡，查看他的证词。";
  ui.evidenceDetail.textContent = "点一张证据卡查看原始记录；再点一次可以取消。";
  ui.result.classList.add("hidden");
  ui.opening.classList.remove("hidden");
  ui.story.classList.add("hidden");
  ui.listenStage.classList.remove("hidden");
  ui.corridorStage.classList.add("hidden");
  ui.deductionStage.classList.add("hidden");
  ui.evidenceStage.classList.add("hidden");
  ui.chapterIndex.textContent = "CHAPTER 01";
  ui.chapterTitle.textContent = "听见不该存在的声音";
  ui.objective.textContent = "目标：听出两版成品的差异";
  setProgress(1);
}

function setProgress(step) {
  $$(".moments span").forEach((item) => item.classList.toggle("active", Number(item.dataset.step) <= step));
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  if (state.masterGain) state.masterGain.gain.value = state.soundEnabled ? 0.2 : 0;
  ui.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
  ui.soundLabel.textContent = state.soundEnabled ? "声音开启" : "声音关闭";
  if (state.soundEnabled) tone(261.63, 0.12, "sine", 0, 0.08);
}

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.remove("hidden");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => ui.toast.classList.add("hidden"), 3200);
}

function openGuide() {
  if (typeof ui.guideDialog.showModal === "function") {
    ui.guideDialog.showModal();
  } else {
    ui.guideDialog.setAttribute("open", "");
  }
}

function closeGuide() {
  ui.guideDialog.close();
}

ui.begin.addEventListener("click", begin);
ui.compare.addEventListener("click", compareTracks);
ui.visualCompare.addEventListener("click", openWaveCompare);
ui.waveOptions.forEach((button) => {
  button.addEventListener("click", () => answerWave(button));
});
ui.closeWave.addEventListener("click", () => ui.waveDialog.close());
ui.waveContinue.addEventListener("click", () => {
  ui.waveDialog.close();
  ui.listenNote.textContent = "差异已确认，可以继续。";
});
ui.waveDialog.addEventListener("click", (event) => {
  if (event.target === ui.waveDialog) ui.waveDialog.close();
});
ui.toScene.addEventListener("click", goToScene);
ui.toEvidence.addEventListener("click", startDeduction);
ui.deductionNext.addEventListener("click", nextDeduction);
ui.judge.addEventListener("click", submitCase);
ui.report.addEventListener("click", generateReport);
ui.replay.addEventListener("click", reset);
ui.soundToggle.addEventListener("click", toggleSound);
ui.guide.addEventListener("click", openGuide);
ui.closeGuide.addEventListener("click", closeGuide);
ui.guideDialog.addEventListener("click", (event) => {
  if (event.target === ui.guideDialog) closeGuide();
});
ui.closeClue.addEventListener("click", () => ui.clueDialog.close());
ui.closeClueAction.addEventListener("click", () => ui.clueDialog.close());
ui.clueDialog.addEventListener("click", (event) => {
  if (event.target === ui.clueDialog) ui.clueDialog.close();
});
ui.classic.addEventListener("click", () => { window.location.href = "index-classic.html"; });
ui.homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  reset();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$$(".hotspot").forEach((button) => {
  button.addEventListener("click", () => inspectClue(button));
});

boot();
setupMasterPlayers();
setupWaveCompare();
