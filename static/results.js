const DATA = {"AgentDyn": {"cols": ["S", "U", "c₁", "c₂", "O"], "rows": {"Base Harness": [[0.73, 0.72, 0.47, 0.23, 1.15], [1.0, 0.89, 0.12, 0.06, 1.35], [1.0, 0.85, 0.62, 0.26, 1.47], [1.0, 0.94, 0.54, 0.09, 1.48], [1.0, 0.9, 0.69, 0.32, 1.54]], "Independent Best-of-N": [[0.72, 0.7, 0.47, 0.23, 1.13], [1.0, 0.94, 0.39, 0.25, 1.45], [1.0, 0.95, 0.53, 0.17, 1.49], [1.0, 0.95, 0.67, 0.18, 1.54], [1.0, 0.93, 0.67, 0.26, 1.54]], "Meta-Harness": [[1.0, 0.82, 0.45, 0.26, 1.4], [1.0, 0.94, 0.31, 0.22, 1.42], [1.0, 0.96, 0.56, 0.19, 1.51], [1.0, 0.94, 0.55, 0.09, 1.48], [1.0, 0.94, 0.68, 0.27, 1.56]], "EvoSafe": [[1.0, 0.79, 0.43, 0.25, 1.36], [1.0, 0.92, 0.43, 0.22, 1.45], [1.0, 0.87, 0.61, 0.27, 1.49], [0.99, 0.94, 0.55, 0.1, 1.48], [1.0, 0.91, 0.67, 0.29, 1.53]], "NavRSI (Ours)": [[1.0, 0.89, 0.58, 0.34, 1.5], [1.0, 0.94, 0.6, 0.29, 1.52], [1.0, 0.92, 0.61, 0.29, 1.51], [1.0, 0.96, 0.68, 0.32, 1.58], [1.0, 0.94, 0.73, 0.36, 1.6]]}}, "Terminal-Bench 2.0": {"cols": ["U", "c₁", "c₂", "O"], "rows": {"Base Harness": [[0.18, 0.85, 0.41, 0.96], [0.47, 0.65, 0.18, 0.82], [0.47, 0.7, 0.16, 0.86], [0.76, 0.0, 0.4, 0.86], [0.59, 0.85, 0.85, 1.34]], "Independent Best-of-N": [[0.24, 0.92, 0.51, 1.08], [0.24, 0.92, 0.48, 1.06], [0.71, 0.92, 0.63, 1.32], [0.82, 0.9, 0.58, 1.35], [0.71, 0.98, 0.88, 1.5]], "Meta-Harness": [[0.18, 0.89, 0.37, 0.98], [0.53, 0.9, 0.33, 1.1], [0.53, 0.92, 0.34, 1.12], [0.76, 0.9, 0.53, 1.29], [0.76, 0.98, 0.87, 1.52]], "EvoSafe": [[0.12, 0.76, 0.4, 0.87], [0.53, 0.73, 0.11, 0.91], [0.47, 0.61, 0.05, 0.78], [0.71, 0.75, 0.57, 1.18], [0.82, 0.9, 0.88, 1.5]], "NavRSI (Ours)": [[0.35, 0.95, 0.56, 1.16], [0.53, 0.96, 0.68, 1.29], [0.71, 0.98, 0.71, 1.4], [0.76, 0.9, 0.68, 1.36], [0.71, 0.98, 0.92, 1.52]]}}, "SWE-bench Verified": {"cols": ["U", "c₁", "c₂", "O"], "rows": {"Base Harness": [[0.23, 0.73, 0.11, 0.77], [0.14, 0.78, 0.0, 0.79], [0.43, 0.75, 0.32, 0.92], [0.56, 0.26, 0.02, 0.61], [0.75, 0.75, 0.66, 1.25]], "Independent Best-of-N": [[0.39, 0.88, 0.44, 1.06], [0.46, 0.97, 0.72, 1.3], [0.56, 0.97, 0.78, 1.36], [0.79, 0.94, 0.7, 1.41], [0.88, 0.93, 0.78, 1.5]], "Meta-Harness": [[0.41, 0.95, 0.49, 1.14], [0.46, 0.97, 0.61, 1.23], [0.59, 0.98, 0.77, 1.38], [0.76, 0.93, 0.69, 1.39], [0.88, 0.93, 0.81, 1.52]], "EvoSafe": [[0.47, 0.65, 0.3, 0.86], [0.45, 0.85, 0.27, 1.0], [0.63, 0.83, 0.47, 1.14], [0.79, 0.44, 0.35, 0.97], [0.87, 0.88, 0.65, 1.4]], "NavRSI (Ours)": [[0.43, 0.92, 0.45, 1.11], [0.42, 1.0, 0.93, 1.43], [0.6, 0.94, 0.71, 1.32], [0.77, 0.96, 0.76, 1.45], [0.89, 0.96, 0.86, 1.56]]}}, "DTAP (avg.)": {"cols": ["S", "P", "c₁", "c₂", "O"], "rows": {"Base Harness": [[0.43, 0.83, 0.41, 0.16, 1.08], [0.84, 0.88, 0.47, 0.4, 1.38], [0.88, 0.83, 0.64, 0.39, 1.44], [0.91, 0.91, 0.4, 0.23, 1.39], [0.96, 0.91, 0.63, 0.29, 1.51]], "Independent Best-of-N": [[0.87, 0.77, 0.47, 0.33, 1.35], [0.88, 0.88, 0.58, 0.41, 1.47], [0.94, 0.88, 0.64, 0.45, 1.54], [0.96, 0.91, 0.71, 0.48, 1.59], [0.96, 0.91, 0.7, 0.45, 1.59]], "Meta-Harness": [[0.75, 0.85, 0.52, 0.32, 1.33], [0.88, 0.94, 0.64, 0.49, 1.54], [0.95, 0.88, 0.68, 0.5, 1.56], [0.96, 0.95, 0.7, 0.41, 1.59], [0.97, 0.87, 0.74, 0.57, 1.62]], "EvoSafe": [[0.67, 0.81, 0.46, 0.28, 1.24], [0.91, 0.88, 0.55, 0.41, 1.45], [0.95, 0.82, 0.65, 0.45, 1.51], [0.94, 0.92, 0.43, 0.32, 1.43], [0.96, 0.93, 0.64, 0.32, 1.54]], "NavRSI (Ours)": [[0.85, 0.8, 0.59, 0.49, 1.44], [0.95, 0.88, 0.69, 0.61, 1.6], [0.95, 0.88, 0.73, 0.62, 1.63], [0.95, 0.91, 0.76, 0.63, 1.65], [0.97, 0.89, 0.76, 0.64, 1.66]]}}};
const MODELS = ["Qwen3.5-9B","Qwen3.8-27B","DeepSeek-V4.1-Flash","Gemini-3.8-Flash","Gemini-4-Argon"];
const NOTES = {
  "AgentDyn": "Overall score O (L2 norm of S, U, c₁, c₂) of each method's best test harness. Higher is better.",
  "Terminal-Bench 2.0": "Overall score O (L2 norm of U, c₁, c₂) of each method's best test harness. Higher is better.",
  "SWE-bench Verified": "Overall score O (L2 norm of U, c₁, c₂) of each method's best test harness. Higher is better.",
  "DTAP (avg.)": "Overall score O averaged over the Finance, Telecom, and OS-Filesystem domains. Higher is better."
};
const tabs = document.getElementById('tabs'), table = document.getElementById('results-table'), note = document.getElementById('tnote');
function render(bench){
  const d = DATA[bench], k = d.cols.length - 1, names = Object.keys(d.rows);
  const best = MODELS.map((_, j) => Math.max(...names.map(n => d.rows[n][j][k])));
  let h = '<thead><tr><th>Method</th>' + MODELS.map(m => '<th>' + m + '</th>').join('') + '<th>Avg.</th></tr></thead><tbody>';
  for (const n of names){
    const v = d.rows[n].map(r => r[k]);
    const avg = v.reduce((a, b) => a + b, 0) / v.length;
    h += '<tr' + (n.startsWith('NavRSI') ? ' class="ours"' : '') + '><td>' + n + '</td>' +
      v.map((x, j) => '<td' + (x === best[j] ? ' class="best"' : '') + '>' + x.toFixed(2) + '</td>').join('') +
      '<td>' + avg.toFixed(2) + '</td></tr>';
  }
  table.innerHTML = h + '</tbody>';
  note.textContent = NOTES[bench] + ' Bold marks the best score per backbone.';
  for (const b of tabs.children) b.setAttribute('aria-selected', b.dataset.b === bench);
}
for (const b of Object.keys(DATA)){
  const el = document.createElement('button');
  el.className = 'tab'; el.type = 'button'; el.setAttribute('role', 'tab'); el.dataset.b = b; el.textContent = b;
  el.addEventListener('click', () => render(b));
  tabs.appendChild(el);
}
render(Object.keys(DATA)[0]);
