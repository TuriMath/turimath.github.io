// Home page and theorems.html: the theorem list, live from GitHub issues (data.js).
// On the home page #thm-list has data-limit, so it shows only the latest few and links to the full list.
const TEAM = [
  ['Hilbert', 'Scout & planner', 'H'], ['Noether', 'Formalizer A', 'N'], ['Gauss', 'Formalizer B', 'G'],
  ['Euler', 'Prover', 'E'], ['Gödel', 'Critic', 'Γ'],
];
const team = document.getElementById('team-list');
if (team) for (const [name, role, mark] of TEAM) {
  const a = el('div', null, 'agent');
  a.innerHTML = `<svg viewBox="0 0 64 64" class="chalk" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="#F2F2F2" stroke-width="2.5"/>`
    + `<text x="32" y="44" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="34" fill="#F2F2F2">${mark}</text></svg>`;
  a.append(el('b', name, 'chalk'), el('span', role));
  team.append(a);
}

const thmList = document.getElementById('thm-list');
const showError = html => thmList.replaceChildren(Object.assign(el('p', null, 'empty'), {innerHTML: html}));

loadTheorems().then(list => {
  try {
    thmList.replaceChildren();
    if (!list.length) { thmList.append(el('p', 'The first theorem is being picked.', 'empty')); return; }
    const limit = Number(thmList.dataset.limit) || 0;
    const numbered = list.map((t, k) => [t, k + 1]);
    const shown = limit ? numbered.slice(-limit).reverse() : numbered;
    shown.forEach(([t, n]) => {
      const row = el('article', null, 'thm');
      const gh = el('a', 'GitHub ↗'); gh.href = repoUrl(t); gh.rel = 'noopener';
      row.append(el('h3', n + '. ' + t.name), gh);
      thmList.append(row);
    });
    const more = document.getElementById('thm-more');
    if (more) more.querySelector('a').textContent = `All ${list.length} theorem${list.length === 1 ? '' : 's'} →`;
  } catch (e) {
    console.error('TuriMath: could not draw the theorem list', e);
    showError('Something went wrong drawing the list. Every theorem is an issue in <a href="https://github.com/TuriMath/theorems/issues?q=label%3Atheorem">TuriMath/theorems</a>.');
  }
}).catch(e => {
  console.error('TuriMath: no theorem data', e);
  showError('Couldn\'t reach GitHub just now. Every theorem is an issue in <a href="https://github.com/TuriMath/theorems/issues?q=label%3Atheorem">TuriMath/theorems</a>.');
});
