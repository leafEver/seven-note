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
  originalAudio: $("#originalAudio"),
  anomalyAudio: $("#anomalyAudio"),
  masters: $$(".master-card"),
  listenNote: $("#listenNote"),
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
  clueQuestion: $("#clueQuestion"),
  channels: $("#channelList"),
  activeTracks: $("#activeTracks"),
  waveBars: $("#waveBars"),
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

const channels = [
  { id: "drums", label: "鼓组", hint: "DRUM BUS", freq: 82, type: "sine" },
  { id: "bass", label: "贝斯", hint: "BASS BUS", freq: 110, type: "triangle" },
  { id: "vocal", label: "人声", hint: "VOCAL STEM", freq: 330, type: "sine" },
  { id: "synth", label: "合成器", hint: "SYNTH PAD", freq: 440, type: "triangle" },
];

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

const clueQuestions = {
  "access-log": "卡属于 L.C.，但 L.C. 的直播画面能解释这次开门吗？",
  "private-chat": "卡为什么会在别人手里？这句话能解释门禁记录吗？",
  "upload-log": "“系统自动生成”能解释账号和设备的对应关系吗？",
  "live-video": "L.C. 不在门口，那么开门的究竟是谁？",
  "voice-memo": "B 版多出的七音，与这段语音里的旋律是什么关系？",
  "file-diff": "署名被删、旋律被加，这两件事像一次误传吗？",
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
  activeTracks: new Set(),
  playedMasters: new Set(),
  currentMaster: null,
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

function playAnomaly() {
  [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77].forEach((freq, index) => {
    tone(freq, 0.24, "triangle", 0.22 + index * 0.16, 0.15);
  });
}

async function boot() {
  try {
    const response = await fetch("game_data.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    renderChannels();
    renderSuspects();
    renderMotives();
    renderClueSheet();
    ui.begin.disabled = false;
  } catch (error) {
    showToast(`案件载入失败：${error.message}`);
    console.error(error);
  }
}

function renderChannels() {
  ui.channels.innerHTML = channels.map((channel) => `
    <button class="channel" type="button" data-channel="${channel.id}" aria-pressed="false">
      <small>${escapeHtml(channel.hint)}</small>
      <b><i></i>${escapeHtml(channel.label)}</b>
    </button>
  `).join("");
  ui.channels.querySelectorAll(".channel").forEach((button) => {
    button.addEventListener("click", () => toggleChannel(button));
  });
}

function toggleChannel(button) {
  const id = button.dataset.channel;
  if (state.activeTracks.has(id)) {
    state.activeTracks.delete(id);
  } else {
    state.activeTracks.add(id);
    const channel = channels.find((item) => item.id === id);
    tone(channel.freq, 0.18, channel.type, 0, 0.14);
  }
  updateAudioUi();
}

function updateAudioUi() {
  ui.channels.querySelectorAll(".channel").forEach((button) => {
    const active = state.activeTracks.has(button.dataset.channel);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  ui.activeTracks.textContent = `${state.activeTracks.size} / 4`;
  ui.waveBars.classList.toggle("on", state.activeTracks.size > 0);
  const isolated = state.activeTracks.has("vocal") && state.activeTracks.has("synth");
  ui.channels.classList.toggle("isolated", isolated);
}

function begin() {
  ensureAudio();
  tone(110, 0.8, "sine", 0, 0.06);
  tone(164.81, 0.8, "triangle", 0.12, 0.04);
  ui.opening.classList.add("hidden");
  ui.story.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("第 1 步：戴上耳机，先听 A，再听 B，留意中后段多出来的高音。");
}

function compareTracks() {
  if (state.comparePending || state.playedMasters.size < 2) return;
  state.comparePending = true;
  ui.compare.disabled = true;
  ui.compare.textContent = "正在标记差异…";
  playAnomaly();
  state.compareTimer = window.setTimeout(() => {
    state.discovered.add("voice-memo");
    state.discovered.add("file-diff");
    ui.voiceReveal.classList.remove("hidden");
    ui.compare.textContent = "差异已标记";
    state.comparePending = false;
    ui.voiceReveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
    showToast("你已经听出关键差异。接下来查清楚这串旋律是谁留下的。");
  }, 1350);
}

function setupMasterPlayers() {
  const pairs = {
    original: { audio: ui.originalAudio, card: $('[data-master="original"]') },
    anomaly: { audio: ui.anomalyAudio, card: $('[data-master="anomaly"]') },
  };

  Object.entries(pairs).forEach(([kind, player]) => {
    player.audio.addEventListener("play", () => {
      const other = kind === "original" ? pairs.anomaly : pairs.original;
      if (!other.audio.paused) other.audio.pause();
      state.currentMaster = kind;
      ui.masters.forEach((card) => card.classList.remove("playing"));
      player.card.classList.add("playing");
      player.card.querySelector(".master-play").textContent = "Ⅱ";
    });

    player.audio.addEventListener("timeupdate", () => {
      const progress = player.audio.duration
        ? Math.min(1, player.audio.currentTime / player.audio.duration)
        : 0;
      player.card.querySelector(".master-progress i").style.width = `${progress * 100}%`;
      if (player.audio.currentTime >= 4.2) markMasterPlayed(kind);
    });

    const stopPlaying = () => {
      player.card.classList.remove("playing");
      player.card.querySelector(".master-play").textContent = "▶";
    };
    player.audio.addEventListener("pause", stopPlaying);
    player.audio.addEventListener("ended", () => {
      stopPlaying();
      markMasterPlayed(kind);
      player.card.querySelector(".master-play").textContent = "↺";
    });
    player.audio.muted = !state.soundEnabled;
    player.card.addEventListener("click", () => {
      if (player.audio.paused) player.audio.play().catch((error) => {
        showToast(`音频没有播放：${error.message}`);
      });
      else player.audio.pause();
    });
  });
}

function markMasterPlayed(kind) {
  if (state.playedMasters.has(kind)) return;
  state.playedMasters.add(kind);
  $(`[data-master="${kind}"]`).classList.add("played");
  const remaining = 2 - state.playedMasters.size;
  if (remaining > 0) {
    ui.listenNote.textContent = "还差一版。再听另一个版本，留意中后段高处。";
  } else {
    ui.compare.disabled = false;
    ui.compare.textContent = "我听到多出来的旋律了";
    ui.listenNote.textContent = "现在可以提交你的听觉发现。若还不确定，可以重新听一次。";
  }
}

function goToScene() {
  ui.listenStage.classList.add("hidden");
  ui.corridorStage.classList.remove("hidden");
  state.stage = 2;
  ui.chapterIndex.textContent = "CHAPTER 02";
  ui.chapterTitle.textContent = "门卡背后的时间线";
  ui.objective.textContent = "目标：检查门禁、直播、设备与聊天，找出矛盾";
  setProgress(2);
  window.scrollTo({ top: 0, behavior: "smooth" });
  tone(196, 0.35, "sine", 0, 0.08);
  showToast("第 2 步：四个发光物件都要点开，变成绿色才算检查完成。");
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
  ui.clueQuestion.textContent = clueQuestions[id] || "这条记录与哪条事实冲突？";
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
  showToast("第 3 步：选中一位嫌疑人、一个动机，再钉上三张证据卡。");
}

function startDeduction() {
  ui.corridorStage.classList.add("hidden");
  ui.deductionStage.classList.remove("hidden");
  state.deductionIndex = 0;
  state.solvedDeductions.clear();
  ui.chapterIndex.textContent = "CHAPTER 03";
  ui.chapterTitle.textContent = "把记录变成推理";
  ui.objective.textContent = "目标：解释三个矛盾，不要只凭印象选人";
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
    ui.deductionFeedbackText.textContent = `还差一步：${deduction.hint}`;
    ui.deductionFeedback.classList.remove("hidden");
    tone(155, 0.16, "triangle", 0, 0.07);
    return;
  }
  button.classList.add("correct");
  state.solvedDeductions.add(deduction.id);
  ui.deductionOptions.querySelectorAll(".deduction-option").forEach((item) => {
    item.disabled = true;
  });
  ui.deductionFeedbackText.textContent = `推理成立：${deduction.explain}`;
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
  state.stage = 1;
  state.activeTracks.clear();
  state.playedMasters.clear();
  state.currentMaster = null;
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
  ui.originalAudio.pause();
  ui.anomalyAudio.pause();
  ui.originalAudio.currentTime = 0;
  ui.anomalyAudio.currentTime = 0;
  ui.masters.forEach((card) => {
    card.classList.remove("playing", "played");
    card.querySelector(".master-play").textContent = "▶";
    card.querySelector(".master-progress i").style.width = "0";
  });
  ui.listenNote.textContent = "两版都听到中段后，才能提交你的发现。";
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
  ui.objective.textContent = "目标：在四条音轨中找出母带里的异常";
  setProgress(1);
  updateAudioUi();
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
  ui.originalAudio.muted = !state.soundEnabled;
  ui.anomalyAudio.muted = !state.soundEnabled;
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
