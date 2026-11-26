const state = {
  data: null,
  culprit: "",
  motive: "",
  evidence: [],
  result: null,
  secondsLeft: 600,
  timerId: null,
};

const $ = (selector) => document.querySelector(selector);
const el = {
  briefing: $("#briefing"),
  start: $("#startButton"),
  hero: $("#hero"),
  caseSection: $("#caseSection"),
  resultSection: $("#resultSection"),
  suspectGrid: $("#suspectGrid"),
  clueGrid: $("#clueGrid"),
  motiveList: $("#motiveList"),
  culpritOptions: $("#culpritOptions"),
  evidenceCount: $("#evidenceCount"),
  submit: $("#submitButton"),
  countdown: $("#countdown"),
  caseCountdown: $("#caseCountdown"),
  score: $("#scoreValue"),
  grade: $("#gradeText"),
  summary: $("#resultSummary"),
  verdictList: $("#verdictList"),
  truth: $("#truthText"),
  reportButton: $("#reportButton"),
  reportOutput: $("#reportOutput"),
  restart: $("#restartButton"),
  back: $("#backButton"),
  rulesButton: $("#rulesButton"),
  rulesDialog: $("#rulesDialog"),
  closeRules: $("#closeRules"),
  toast: $("#toast"),
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function boot() {
  try {
    const response = await fetch("game_data.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    el.briefing.textContent = state.data.briefing;
    renderSuspects();
    renderClues();
    renderMotives();
    renderCulprits();
    updateState();
    el.start.disabled = false;
  } catch (error) {
    el.briefing.textContent = `案件载入失败：${error.message}`;
    console.error(error);
  }
}

function renderSuspects() {
  el.suspectGrid.innerHTML = state.data.suspects.map((suspect) => `
    <article class="suspect">
      <div class="suspect-head">
        <span class="avatar">${escapeHtml(suspect.name[0])}</span>
        <div><b>${escapeHtml(suspect.name)}</b><small>${escapeHtml(suspect.role)}</small></div>
      </div>
      <p>${escapeHtml(suspect.statement)}</p>
    </article>
  `).join("");
}

function renderClues() {
  el.clueGrid.innerHTML = state.data.clues.map((clue) => `
    <button class="clue" type="button" data-clue="${escapeHtml(clue.id)}" aria-pressed="false">
      <div class="clue-meta">${escapeHtml(clue.time)} · ${escapeHtml(clue.source)}</div>
      <h4>${escapeHtml(clue.title)}</h4>
      <p>${escapeHtml(clue.content)}</p>
      <span class="clue-source">点击加入或移出证据链</span>
    </button>
  `).join("");
  el.clueGrid.querySelectorAll(".clue").forEach((card) => {
    card.addEventListener("click", () => toggleEvidence(card.dataset.clue));
  });
}

function renderMotives() {
  el.motiveList.innerHTML = state.data.motive.options.map((option) => `
    <button class="option" type="button" data-motive="${escapeHtml(option.id)}" aria-pressed="false">
      <span class="radio"></span>
      <span><b>${escapeHtml(option.label)}</b><span>${escapeHtml(option.detail)}</span></span>
    </button>
  `).join("");
  el.motiveList.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => {
      state.motive = button.dataset.motive;
      el.motiveList.querySelectorAll(".option").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      updateState();
    });
  });
}

function renderCulprits() {
  el.culpritOptions.innerHTML = state.data.suspects.map((suspect) => `
    <button class="culprit-choice" type="button" data-culprit="${escapeHtml(suspect.id)}">
      ${escapeHtml(suspect.name)}
    </button>
  `).join("");
  el.culpritOptions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.culprit = button.dataset.culprit;
      el.culpritOptions.querySelectorAll("button").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
      updateState();
    });
  });
}

function toggleEvidence(id) {
  if (state.evidence.includes(id)) {
    state.evidence = state.evidence.filter((item) => item !== id);
  } else if (state.evidence.length >= state.data.evidence.select_limit) {
    showToast(`证据链最多放 ${state.data.evidence.select_limit} 条记录。`);
    return;
  } else {
    state.evidence.push(id);
  }
  updateState();
}

function updateState() {
  if (!state.data) return;
  el.clueGrid.querySelectorAll(".clue").forEach((card) => {
    const selected = state.evidence.includes(card.dataset.clue);
    card.classList.toggle("selected", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  el.evidenceCount.textContent = `${state.evidence.length} / ${state.data.evidence.select_limit}`;
  el.submit.disabled = !(
    state.culprit &&
    state.motive &&
    state.evidence.length === state.data.evidence.select_limit
  );
}

function startGame() {
  el.hero.classList.add("hidden");
  el.caseSection.classList.remove("hidden");
  if (!state.timerId) {
    state.timerId = window.setInterval(tick, 1000);
    tick();
  }
  el.caseSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function tick() {
  state.secondsLeft = Math.max(0, state.secondsLeft - 1);
  const minutes = String(Math.floor(state.secondsLeft / 60)).padStart(2, "0");
  const seconds = String(state.secondsLeft % 60).padStart(2, "0");
  el.countdown.textContent = `T–${minutes}:${seconds}`;
  el.caseCountdown.textContent = `${minutes}:${seconds}`;
}

async function submit() {
  if (el.submit.disabled) return;
  el.submit.disabled = true;
  const answer = {
    culprit: state.culprit,
    motive: state.motive,
    evidence: [...state.evidence],
  };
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
    showToast("本地判定接口不可用，已切换到浏览器内的同一套规则。");
    console.error(error);
  }
  renderResult();
  el.caseSection.classList.add("hidden");
  el.resultSection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function localJudge(answer) {
  const data = state.data;
  const required = new Set(data.evidence.required);
  const evidence = new Set(answer.evidence);
  const hits = [...evidence].filter((id) => required.has(id));
  const missing = [...required].filter((id) => !evidence.has(id));
  const extras = [...evidence].filter((id) => !required.has(id));
  const culpritOk = answer.culprit === data.culprit.correct;
  const motiveOk = answer.motive === data.motive.correct;
  const evidencePoints = Math.max(
    0,
    Math.round(40 * Math.max(0, (hits.length - extras.length * 0.5) / required.size)),
  );
  const total = (culpritOk ? 35 : 0) + (motiveOk ? 25 : 0) + evidencePoints;
  const culprit = data.suspects.find((item) => item.id === data.culprit.correct);
  const motive = data.motive.options.find((item) => item.id === data.motive.correct);
  const titles = Object.fromEntries(data.clues.map((item) => [item.id, item.title]));
  return {
    score: total,
    grade:
      total === 100 ? "S · 真相还原者" : total >= 75 ? "A · 证据链基本闭合" : total >= 50 ? "B · 接近真相" : "C · 仍需调查",
    passed: total === 100,
    culprit: { correct: culpritOk, name: culprit.name, points: culpritOk ? 35 : 0, max_points: 35 },
    motive: { correct: motiveOk, label: motive.label, points: motiveOk ? 25 : 0, max_points: 25 },
    evidence: {
      missing_titles: missing.map((id) => titles[id]),
      extra_titles: extras.map((id) => titles[id]),
      points: evidencePoints,
      max_points: 40,
    },
    truth: data.truth,
    source_ids: [...required].sort(),
  };
}

function renderResult() {
  const result = state.result;
  el.score.textContent = result.score;
  el.grade.textContent = result.grade;
  el.summary.textContent = result.passed
    ? "门卡只是入口，上传记录和语音备忘才把周弦钉在时间线上。你还原了完整的替换过程。"
    : "判定已经完成。下面会指出凶手、动机和证据链中哪些部分脱离了事实。";
  el.truth.textContent = result.truth;

  const evidenceText = [
    result.evidence.missing_titles.length
      ? `缺少：${result.evidence.missing_titles.join("；")}。`
      : "",
    result.evidence.extra_titles.length
      ? `混入：${result.evidence.extra_titles.join("；")}。`
      : "",
  ].filter(Boolean).join(" ") || "三条关键证据全部命中。";

  el.verdictList.innerHTML = `
    <article class="verdict">
      <span class="${result.culprit.correct ? "ok" : "bad"}">WHO · ${result.culprit.correct ? "正确" : "错误"}</span>
      <b>${result.culprit.points} / ${result.culprit.max_points}</b>
      <p>真正替换母带的人：${escapeHtml(result.culprit.name)}</p>
    </article>
    <article class="verdict">
      <span class="${result.motive.correct ? "ok" : "bad"}">WHY · ${result.motive.correct ? "正确" : "偏离"}</span>
      <b>${result.motive.points} / ${result.motive.max_points}</b>
      <p>动机：${escapeHtml(result.motive.label)}</p>
    </article>
    <article class="verdict">
      <span class="${result.evidence.points === 40 ? "ok" : "bad"}">PROOF · ${result.evidence.points} 分</span>
      <b>${result.evidence.points} / ${result.evidence.max_points}</b>
      <p>${escapeHtml(evidenceText)}</p>
    </article>
  `;

  el.reportOutput.textContent = "";
  el.reportOutput.classList.add("hidden");
  el.reportButton.disabled = false;
  el.reportButton.textContent = "生成结案陈词";
}

async function generateReport() {
  if (!state.result) return;
  el.reportButton.disabled = true;
  el.reportButton.textContent = "正在写结案陈词…";
  try {
    const response = await fetch("api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        culprit: state.culprit,
        motive: state.motive,
        evidence: state.evidence,
      }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `HTTP ${response.status}`);
    el.reportOutput.textContent = payload.report;
  } catch (error) {
    el.reportOutput.textContent =
      `AI 结案陈词未生成：${error.message}\n\n凶手、动机、证据和分数已经由本地规则完成。`;
  } finally {
    el.reportOutput.classList.remove("hidden");
    el.reportButton.disabled = false;
    el.reportButton.textContent = "重新生成";
  }
}

function reset() {
  state.culprit = "";
  state.motive = "";
  state.evidence = [];
  state.result = null;
  state.secondsLeft = 600;
  el.countdown.textContent = "T–10:00";
  el.caseCountdown.textContent = "10:00";
  document.querySelectorAll(".selected").forEach((item) => item.classList.remove("selected"));
  document.querySelectorAll("[aria-pressed]").forEach((item) => item.setAttribute("aria-pressed", "false"));
  updateState();
  el.resultSection.classList.add("hidden");
  el.caseSection.classList.remove("hidden");
  el.caseSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.remove("hidden");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => el.toast.classList.add("hidden"), 3200);
}

el.start.addEventListener("click", startGame);
el.submit.addEventListener("click", submit);
el.restart.addEventListener("click", reset);
el.reportButton.addEventListener("click", generateReport);
el.back.addEventListener("click", () => {
  el.resultSection.classList.add("hidden");
  el.hero.classList.remove("hidden");
  el.hero.scrollIntoView({ behavior: "smooth" });
});
el.rulesButton.addEventListener("click", () => el.rulesDialog.showModal());
el.closeRules.addEventListener("click", () => el.rulesDialog.close());
el.rulesDialog.addEventListener("click", (event) => {
  if (event.target === el.rulesDialog) el.rulesDialog.close();
});

boot();
