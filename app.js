const themes = [
  {
    id: "career",
    name: "事业",
    keywords: ["进阶", "筹谋", "秩序", "机缘", "内修"],
    narratives: [
      "云势渐起，象成于行。你正在走一段由沉稳铺路的上升之途，不必急于求成，只需让节奏与愿景对齐。",
      "火光不耀而自明，事势在暗处酝酿。你越能稳住核心，越能在合适时机见到转机。",
      "风行地上，万物有序。此时宜立规矩、定边界，让事务有条不紊地生长。"
    ],
    advice: ["先固本再扩张", "择一件最重要的事深耕", "以礼以序争取同盟", "保持持续输出", "以结果为信"],
    cautions: ["避免被短期情绪牵引", "勿与时间赛跑", "慎用承诺与赌注", "别忽略团队的节奏", "防止目标分散"],
    questions: ["你是否在追逐别人的标准？", "你的努力与方向一致吗？"]
  },
  {
    id: "wealth",
    name: "财运",
    keywords: ["节流", "积累", "洞察", "时机", "风控"],
    narratives: [
      "泽水有度，满则盈、缺则待。财势正在重新排布，你的耐心会决定收成的高度。",
      "山藏金玉，未露其形。此卦提示你先守后动，谨慎之时更易遇到稳固之利。",
      "水火既济，盈亏自衡。保持节奏与结构，比一时的爆发更可靠。"
    ],
    advice: ["先做预算再扩张", "让收益有复利路径", "建立三层安全垫", "观察一段趋势再出手", "为自己设立底线"],
    cautions: ["避免冲动投资", "别把运气当能力", "警惕信息过载", "不要忽视现金流", "谨防高杠杆诱惑"],
    questions: ["你的收益来自哪里？", "你是否忽略了长期价值？"]
  },
  {
    id: "love",
    name: "情感",
    keywords: ["共鸣", "温度", "边界", "回应", "信任"],
    narratives: [
      "月映澄湖，影随心动。此时情感的真实来自坦诚与安稳的步调，不必急着给答案。",
      "风起而不疾，意在相通。你越是表达真实的需要，越能遇见对等的回应。",
      "火暖而不灼，情势可成。相处的节奏比结果更重要。"
    ],
    advice: ["先表达感受再表达判断", "给彼此留出呼吸感", "明确你的边界与需求", "以倾听换取理解", "为相处设定一个小仪式"],
    cautions: ["避免用冷处理代替沟通", "别拿过去惩罚现在", "警惕一厢情愿", "不要忽视自我价值", "远离过度消耗"],
    questions: ["你是否在等待一个不曾说出口的答案？", "你想被怎样对待？"]
  },
  {
    id: "health",
    name: "健康",
    keywords: ["修复", "节律", "自觉", "清衡", "缓行"],
    narratives: [
      "地气缓升，万物复苏。此卦提示你先稳住日常节律，健康的改善在细水长流中。",
      "山静而安，守则不疲。适合清理负担，给身心一个可持续的节奏。",
      "风行水面，气脉流通。保持轻盈的习惯，会带来更稳定的状态。"
    ],
    advice: ["先调整睡眠再谈效率", "把运动变成固定仪式", "减少高刺激输入", "补足营养与休息", "给自己一个缓冲区"],
    cautions: ["不要用透支换短期成果", "警惕过度焦虑", "避免忽略小信号", "不必追求极端方法", "不要把自己逼太紧"],
    questions: ["你是否在牺牲身体去完成目标？", "什么习惯最消耗你？"]
  },
  {
    id: "study",
    name: "学业",
    keywords: ["专注", "结构", "积累", "突破", "方法"],
    narratives: [
      "文火慢煮，味自成。此卦提醒你建立稳定的学习节奏，收获会在持续中显现。",
      "山高不急，路自清。把目标拆成阶梯，你会更容易看见进步。",
      "风起而行，志在远处。新的学习路径正在展开，先从一处深耕。"
    ],
    advice: ["建立可执行的学习清单", "先打基础再求速度", "用输出检验输入", "为难点预留时间", "保持复盘"],
    cautions: ["避免盲目刷题", "别忽略薄弱点", "不要被比较拉扯", "谨防三分钟热度", "避免无序囤积资料"],
    questions: ["你的学习方法是否适合你？", "你是否在逃避最难的部分？"]
  },
  {
    id: "social",
    name: "人际",
    keywords: ["和合", "节度", "信义", "分寸", "同频"],
    narratives: [
      "泽上有风，言语流转。你的人际关系正进入重构阶段，真诚会筛选出更适合的人。",
      "山下出泉，静而有源。此卦提醒你稳住核心关系，外缘自会随之而来。",
      "火映草木，互相照见。你对他人的态度，会成为彼此关系的镜子。"
    ],
    advice: ["优先维护核心关系", "让对话更具体", "在边界内保持温度", "用行动建立信任", "明确自己的价值"],
    cautions: ["避免过度迎合", "不要在情绪里做决定", "警惕能量失衡", "别忽略及时沟通", "小心过度承诺"],
    questions: ["谁是你最值得信赖的人？", "你是否在隐藏真实的需要？"]
  },
  {
    id: "newyear",
    name: "新年运势",
    keywords: ["开端", "蓄势", "转机", "节律", "愿景"],
    narratives: [
      "岁序初开，气象更新。此卦示你先稳住节奏，再让愿景慢慢落地。",
      "晨光未盛，影已可见。新年之初更适合打基础，让变化顺势发生。",
      "天光入室，万象更新。你的行动将成为这一年的主线。"
    ],
    advice: ["写下年度主轴与底线", "先做一件最小的改变", "保留弹性与节奏", "留出学习与休息时间", "让仪式感成为动力"],
    cautions: ["避免过度乐观承诺", "不要一次铺得太满", "警惕短期诱惑", "减少拖延", "别让杂事稀释主线"],
    questions: ["今年你最想守住的是什么？", "你愿意为它付出什么？"]
  }
];

const trigrams = [
  { key: "坤", name: "地", image: "厚土", quality: "承载" },
  { key: "震", name: "雷", image: "惊雷", quality: "启发" },
  { key: "坎", name: "水", image: "流泉", quality: "渗透" },
  { key: "兑", name: "泽", image: "清泽", quality: "和悦" },
  { key: "艮", name: "山", image: "静山", quality: "止定" },
  { key: "离", name: "火", image: "明火", quality: "光耀" },
  { key: "巽", name: "风", image: "柔风", quality: "渗行" },
  { key: "乾", name: "天", image: "高天", quality: "刚健" }
];

const nameFragments = {
  prefix: ["清", "玄", "澄", "映", "恒", "素", "明", "衡", "静", "澹", "朔", "启"],
  suffix: ["辉", "序", "元", "行", "象", "势", "光", "衡", "合", "象", "和", "问"]
};

const state = {
  themeId: themes[0].id,
  question: "",
  result: null,
  cameraOn: false,
  auraRunning: false
};

const themeList = document.getElementById("themeList");
const questionInput = document.getElementById("question");
const startCameraButton = document.getElementById("startCamera");
const startDivinationButton = document.getElementById("startDivination");
const cameraStatus = document.getElementById("cameraStatus");
const ritualStatus = document.getElementById("ritualStatus");
const cameraPlaceholder = document.getElementById("cameraPlaceholder");
const ritualOverlay = document.getElementById("ritual");
const resultContainer = document.getElementById("result");
const downloadPosterButton = document.getElementById("downloadPoster");
const toggleNightButton = document.getElementById("toggleNight");
const resetFlowButton = document.getElementById("resetFlow");
const video = document.getElementById("camera");
const auraCanvas = document.getElementById("aura");
const auraCtx = auraCanvas.getContext("2d");

function createThemeButtons() {
  themes.forEach((theme) => {
    const btn = document.createElement("button");
    btn.className = "theme" + (theme.id === state.themeId ? " active" : "");
    btn.textContent = theme.name;
    btn.type = "button";
    btn.addEventListener("click", () => {
      state.themeId = theme.id;
      document.querySelectorAll(".theme").forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
    });
    themeList.appendChild(btn);
  });
}

function randomPick(list, count) {
  const pool = [...list];
  const picks = [];
  while (picks.length < count && pool.length) {
    const idx = Math.floor(Math.random() * pool.length);
    picks.push(pool.splice(idx, 1)[0]);
  }
  return picks;
}

function cryptoRandom() {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  return array[0] / (0xffffffff + 1);
}

function generateLines() {
  const lines = [];
  for (let i = 0; i < 6; i += 1) {
    lines.push(cryptoRandom() > 0.5 ? 1 : 0);
  }
  return lines;
}

function trigramFromLines(bits) {
  const index = bits[0] + bits[1] * 2 + bits[2] * 4;
  return trigrams[index];
}

function generateHexagramName(upper, lower) {
  const prefix = randomPick(nameFragments.prefix, 1)[0];
  const suffix = randomPick(nameFragments.suffix, 1)[0];
  return `${prefix}${upper.name}${lower.name}${suffix}卦`;
}

function buildHexagramElement(lines) {
  const container = document.createElement("div");
  container.className = "hexagram";
  for (let i = 5; i >= 0; i -= 1) {
    const line = document.createElement("div");
    line.className = "line" + (lines[i] === 1 ? " yang" : " yin");
    container.appendChild(line);
  }
  return container;
}

function generateResult() {
  const theme = themes.find((item) => item.id === state.themeId) || themes[0];
  const lines = generateLines();
  const lower = trigramFromLines(lines.slice(0, 3));
  const upper = trigramFromLines(lines.slice(3));
  const name = generateHexagramName(upper, lower);
  const keywordPool = [...theme.keywords, upper.quality, lower.quality];
  const keywords = randomPick(keywordPool, 5).slice(0, 5);
  const narrative = randomPick(theme.narratives, 1)[0];
  const advices = randomPick(theme.advice, 3);
  const cautions = randomPick(theme.cautions, 3);
  const questions = randomPick(theme.questions, 2);

  return {
    theme: theme.name,
    question: state.question,
    name,
    lines,
    keywords,
    narrative: `${narrative} 上卦为${upper.image}，下卦为${lower.image}，象征${upper.quality}与${lower.quality}在你此刻的命题中交织。`,
    advices,
    cautions,
    questions
  };
}

function renderResult(result) {
  resultContainer.innerHTML = "";
  resultContainer.classList.remove("empty");

  const blockA = document.createElement("div");
  blockA.className = "result-block";
  blockA.innerHTML = `
    <div class="block-title">A. 卦象信息</div>
    <div><strong>卦名：</strong>${result.name}</div>
    <div class="keywords">${result.keywords.map((k) => `<span class="keyword">${k}</span>`).join("")}</div>
  `;
  blockA.appendChild(buildHexagramElement(result.lines));

  const blockB = document.createElement("div");
  blockB.className = "result-block";
  blockB.innerHTML = `
    <div class="block-title">B. 未来启示</div>
    <div>${result.narrative}</div>
  `;

  const blockC = document.createElement("div");
  blockC.className = "result-block";
  blockC.innerHTML = `
    <div class="block-title">C. 行动建议</div>
    <div class="list">
      <div>顺势而为：${result.advices.join("；")}</div>
      <div>需要警惕：${result.cautions.join("；")}</div>
    </div>
  `;

  const blockD = document.createElement("div");
  blockD.className = "result-block";
  blockD.innerHTML = `
    <div class="block-title">D. 自省提问</div>
    <div class="list">
      ${result.questions.map((q) => `<div>${q}</div>`).join("")}
    </div>
  `;

  const meta = document.createElement("div");
  meta.className = "result-block";
  meta.innerHTML = `
    <div class="block-title">此刻命题</div>
    <div>主题：${result.theme}</div>
    <div>提问：${result.question || "（未填写）"}</div>
  `;

  resultContainer.appendChild(blockA);
  resultContainer.appendChild(blockB);
  resultContainer.appendChild(blockC);
  resultContainer.appendChild(blockD);
  resultContainer.appendChild(meta);
}

function updateQuestion() {
  state.question = questionInput.value.trim();
}

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false
    });
    video.srcObject = stream;
    state.cameraOn = true;
    cameraPlaceholder.style.display = "none";
    cameraStatus.textContent = "观相中 · 画面仅本地显示";
    startDivinationButton.disabled = false;
    startAura();
  } catch (err) {
    cameraStatus.textContent = "摄像头未开启，将以想象观相";
    startDivinationButton.disabled = false;
  }
}

function startAura() {
  state.auraRunning = true;
  resizeAura();
  requestAnimationFrame(drawAura);
}

function resizeAura() {
  const dpr = window.devicePixelRatio || 1;
  const rect = auraCanvas.getBoundingClientRect();
  auraCanvas.width = rect.width * dpr;
  auraCanvas.height = rect.height * dpr;
  auraCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawAura(time) {
  if (!state.auraRunning) return;
  const rect = auraCanvas.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  auraCtx.clearRect(0, 0, w, h);

  const t = time / 1000;
  const centerX = w / 2;
  const centerY = h / 2;
  const base = Math.min(w, h) * 0.22;

  for (let i = 0; i < 3; i += 1) {
    const radius = base + i * 28 + Math.sin(t * 0.8 + i) * 6;
    auraCtx.beginPath();
    auraCtx.strokeStyle = `rgba(198, 164, 102, ${0.35 - i * 0.08})`;
    auraCtx.lineWidth = 1.5;
    auraCtx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    auraCtx.stroke();
  }

  auraCtx.strokeStyle = "rgba(198, 164, 102, 0.35)";
  auraCtx.lineWidth = 1;
  auraCtx.beginPath();
  auraCtx.moveTo(centerX - base - 40, centerY);
  auraCtx.lineTo(centerX + base + 40, centerY);
  auraCtx.moveTo(centerX, centerY - base - 40);
  auraCtx.lineTo(centerX, centerY + base + 40);
  auraCtx.stroke();

  auraCtx.beginPath();
  auraCtx.strokeStyle = "rgba(255, 255, 255, 0.15)";
  auraCtx.arc(centerX, centerY, base + 64, t * 0.6, t * 0.6 + Math.PI);
  auraCtx.stroke();

  requestAnimationFrame(drawAura);
}

function startDivination() {
  updateQuestion();
  ritualOverlay.classList.add("active");
  ritualStatus.textContent = "推演中";
  startDivinationButton.disabled = true;
  setTimeout(() => {
    ritualOverlay.classList.remove("active");
    ritualStatus.textContent = "卦象已成";
    state.result = generateResult();
    renderResult(state.result);
    downloadPosterButton.disabled = false;
    startDivinationButton.disabled = false;
  }, 2200);
}

function resetFlow() {
  ritualStatus.textContent = "静候起卦";
  resultContainer.classList.add("empty");
  resultContainer.innerHTML = '<div class="empty-state">观相之后，方可起卦。</div>';
  downloadPosterButton.disabled = true;
}

function toggleNight() {
  document.body.classList.toggle("night");
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split("");
  let line = "";
  let offsetY = y;
  words.forEach((char) => {
    const testLine = line + char;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, offsetY);
      line = char;
      offsetY += lineHeight;
    } else {
      line = testLine;
    }
  });
  if (line) ctx.fillText(line, x, offsetY);
  return offsetY + lineHeight;
}

function drawPoster(result) {
  const canvas = document.createElement("canvas");
  const width = 900;
  const height = 1200;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = document.body.classList.contains("night") ? "#111311" : "#f3efe7";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(198,164,102,0.6)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  ctx.fillStyle = document.body.classList.contains("night") ? "#e8e0d6" : "#171512";
  ctx.font = "28px Songti SC, serif";
  ctx.fillText("Face · I Ching", 60, 100);

  ctx.font = "22px Songti SC, serif";
  ctx.fillText(result.name, 60, 150);

  ctx.font = "16px PingFang SC, sans-serif";
  ctx.fillText(`主题：${result.theme}`, 60, 190);
  ctx.fillText(`提问：${result.question || "（未填写）"}`, 60, 220);

  ctx.strokeStyle = ctx.fillStyle;
  let y = 270;
  result.lines.slice().reverse().forEach((line) => {
    ctx.lineWidth = 6;
    if (line === 1) {
      ctx.beginPath();
      ctx.moveTo(60, y);
      ctx.lineTo(300, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(60, y);
      ctx.lineTo(160, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(200, y);
      ctx.lineTo(300, y);
      ctx.stroke();
    }
    y += 22;
  });

  ctx.font = "16px PingFang SC, sans-serif";
  ctx.fillText("关键词：" + result.keywords.join(" · "), 60, 430);

  y = 470;
  ctx.font = "18px Songti SC, serif";
  y = wrapText(ctx, result.narrative, 60, y, 780, 28);

  ctx.font = "16px PingFang SC, sans-serif";
  y += 18;
  y = wrapText(ctx, "顺势而为：" + result.advices.join("；"), 60, y, 780, 26);
  y = wrapText(ctx, "需要警惕：" + result.cautions.join("；"), 60, y + 10, 780, 26);

  y = wrapText(ctx, "自省提问：" + result.questions.join(" / "), 60, y + 20, 780, 26);

  ctx.font = "12px PingFang SC, sans-serif";
  ctx.fillStyle = document.body.classList.contains("night") ? "#c4b6a3" : "#3b362e";
  ctx.fillText("仅供文化体验与思考引导", 60, height - 80);

  return canvas;
}

function downloadPoster() {
  if (!state.result) return;
  const poster = drawPoster(state.result);
  const link = document.createElement("a");
  link.download = "face-iching-poster.png";
  link.href = poster.toDataURL("image/png");
  link.click();
}

createThemeButtons();
questionInput.addEventListener("input", updateQuestion);
startCameraButton.addEventListener("click", startCamera);
startDivinationButton.addEventListener("click", startDivination);
downloadPosterButton.addEventListener("click", downloadPoster);
window.addEventListener("resize", resizeAura);
toggleNightButton.addEventListener("click", toggleNight);
resetFlowButton.addEventListener("click", resetFlow);
