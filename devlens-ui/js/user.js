/**
 * 🛠️ USER DASHBOARD SCRIPT
 * Handles resume upload, analysis, and result rendering
 */

// ==========================
// 📁 GLOBAL STATE
// ==========================
let selectedFile = null;
const API_BASE = "http://localhost:8082";

// ==========================
// 📁 FILE SELECT HANDLING
// ==========================
function onFileChange(input) {
  if (input.files && input.files.length > 0) {
    selectedFile = input.files[0];

    const fileNameEl = document.getElementById('fileName');
    const fileSizeEl = document.getElementById('fileSize');
    const selectedBox = document.getElementById('fileSelected');
    const analyzeBtn = document.getElementById('analyzeBtn');

    if (fileNameEl) fileNameEl.textContent = selectedFile.name;
    if (fileSizeEl) fileSizeEl.textContent = formatBytes(selectedFile.size);

    if (selectedBox) selectedBox.classList.add('show');
    if (analyzeBtn) analyzeBtn.disabled = false;
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

// ==========================
// 🚀 ANALYZE RESUME (FIXED)
// ==========================
// 🚀 ANALYZE COMPONENT
async function analyzeResume() {
  const btn = document.getElementById('analyzeBtn');
  const progressWrap = document.getElementById('progressWrap');
  const resultPanel = document.getElementById('resultPanel');

  if (btn) btn.disabled = true;
  if (progressWrap) progressWrap.style.display = 'flex';
  if (resultPanel) resultPanel.style.display = 'none';

  try {
    const formData = new FormData();
    formData.append("file", selectedFile);

    const res = await fetch(`${API_BASE}/candidate/upload`, {
      method: "POST",
      body: formData
    });

    const text = await res.text();
    const data = JSON.parse(text);

    // 🔥 FIRST hide loader
    if (progressWrap) progressWrap.style.display = 'none';

    // 🔥 THEN show result
    renderResults(data);

    // 🔥 IMPORTANT FIX (MISSING)
    if (btn) btn.disabled = false;

  } catch (err) {
    if (progressWrap) progressWrap.style.display = 'none';
    if (btn) btn.disabled = false;
    showToast("Error: " + err.message, true);
  }
}
// 📊 RENDER COMPONENT
function renderResults(data) {
  const resultPanel = document.getElementById('resultPanel');
  if (resultPanel) {
    resultPanel.style.display = 'flex';

  }

  document.getElementById('scoreNum').textContent = data.score || 0;
  // ... immediate population of skillsGrid and suggestionList ...

  if (document.getElementById('analyzeBtn'))
    document.getElementById('analyzeBtn').disabled = false;
}


// ==========================
// 📊 RENDER RESULTS (FIXED)
// ==========================

function renderResults(data) {
  console.log("⚡ FINAL STABLE RENDER");

  const resultPanel = document.getElementById('resultPanel');
  const progressWrap = document.getElementById('progressWrap');
  const analyzeBtn = document.getElementById('analyzeBtn');

  const scoreNum = document.getElementById('scoreNum');
  const scoreVerdict = document.getElementById('scoreVerdict');
  const skillsGrid = document.getElementById('skillsGrid');
  const suggestionList = document.getElementById('suggestionList');
  const skillCount = document.getElementById('skillCount');
  const scoreBreakdown = document.getElementById('scoreBreakdown');

  // 🔥 STEP 1: FORCE HIDE LOADER FIRST
  if (progressWrap) progressWrap.style.display = 'none';

  // 🔥 STEP 2: FORCE SHOW RESULT (NO CLASS CONFLICT)
  if (resultPanel) {
    resultPanel.style.display = 'flex';
  }

  // 🔥 SCORE
  const score = data.score || 0;
  if (scoreNum) scoreNum.textContent = score;

  let verdict = "Needs Improvement";
  let cls = "low";

  if (score >= 80) { verdict = "Excellent Match"; cls = "high"; }
  else if (score >= 50) { verdict = "Good Potential"; cls = "mid"; }

  if (scoreVerdict) {
    scoreVerdict.textContent = verdict;
    scoreVerdict.className = "score-verdict " + cls;
  }

  if (scoreNum) {
    scoreNum.className = "score-num " + cls;
  }

  // 🔥 BREAKDOWN
  if (scoreBreakdown) {
    scoreBreakdown.innerHTML = `
      <div class="breakdown-row">
        <div class="breakdown-label">Skills</div>
        <div class="breakdown-track"><div class="breakdown-fill ${cls}" style="width:${score}%"></div></div>
        <div class="breakdown-val">${score}%</div>
      </div>
      <div class="breakdown-row">
        <div class="breakdown-label">Experience</div>
        <div class="breakdown-track"><div class="breakdown-fill ${cls}" style="width:${score - 10}%"></div></div>
        <div class="breakdown-val">${score - 10}%</div>
      </div>
      <div class="breakdown-row">
        <div class="breakdown-label">Education</div>
        <div class="breakdown-track"><div class="breakdown-fill ${cls}" style="width:${score - 20}%"></div></div>
        <div class="breakdown-val">${score - 20}%</div>
      </div>
      <div class="breakdown-row">
        <div class="breakdown-label">Format</div>
        <div class="breakdown-track"><div class="breakdown-fill ${cls}" style="width:80%"></div></div>
        <div class="breakdown-val">80%</div>
      </div>
    `;
  }

  // 🔥 SKILLS
  const skills = data.skills || [];
  if (skillCount) skillCount.textContent = `${skills.length} found`;

  if (skillsGrid) {
    skillsGrid.innerHTML =
      skills.length > 0
        ? skills.map(s => `<span class="tag tag-blue">${s}</span>`).join('')
        : `<span class="tag tag-dim">No skills found</span>`;
  }

  // 🔥 SUGGESTIONS
  const suggestions = data.suggestions || [];

  if (suggestionList) {
    suggestionList.innerHTML =
      suggestions.length > 0
        ? suggestions.map((s, i) => `
          <div class="suggestion-item">
            <div class="sug-index">${i + 1}</div>
            <div class="sug-text">${s}</div>
          </div>
        `).join('')
        : `<div class="suggestion-item"><div class="sug-text">Good resume</div></div>`;
  }

  // 🔥 ENABLE BUTTON
  if (analyzeBtn) analyzeBtn.disabled = false;
}
// ==========================
// 🛠️ UTILS
// ==========================
function resetAll() {
  selectedFile = null;
  const fileInput = document.getElementById('file');
  if (fileInput) fileInput.value = "";

  const fileSelected = document.getElementById('fileSelected');
  const resultPanel = document.getElementById('resultPanel');
  const analyzeBtn = document.getElementById('analyzeBtn');

  if (fileSelected) fileSelected.classList.remove('show');
  if (resultPanel) resultPanel.style.display = 'none';
  if (analyzeBtn) analyzeBtn.disabled = true;
}

function showToast(msg, isErr = false) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ==========================
// 🏁 EVENT INITIALIZATION
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  // Only bind file change and reset here if onclick used for analyze
  const resetBtn = document.getElementById('resetBtn');
  const fileInput = document.getElementById('file');
  if (resetBtn) resetBtn.addEventListener("click", resetAll);
  if (fileInput) fileInput.addEventListener("change", function () { onFileChange(this); });
});