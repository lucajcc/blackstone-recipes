import { RECIPES } from './recipes.js';

const searchInput = document.getElementById('searchInput');
const recipeGrid = document.getElementById('recipeGrid');
const recipeDetail = document.getElementById('recipeDetail');
const tagFilters = document.getElementById('tagFilters');

let activeRecipeId = RECIPES[0]?.id ?? null;
let activeTag = 'all';
let query = '';

const allTags = ['all', ...new Set(RECIPES.flatMap(r => r.tags || []))];

function badge(label, cls = '') {
  return `<span class="badge ${cls}">${label}</span>`;
}

function heatClass(level) {
  return level || 'off';
}

function renderFilters() {
  tagFilters.innerHTML = allTags.map(tag => `
    <button class="chip ${tag === activeTag ? 'active' : ''}" data-tag="${tag}">${tag}</button>
  `).join('');

  tagFilters.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTag = btn.dataset.tag;
      render();
    });
  });
}

function matches(recipe) {
  const haystack = [
    recipe.title,
    recipe.category,
    recipe.summary,
    ...(recipe.protein || []),
    ...(recipe.method || []),
    ...(recipe.tags || [])
  ].join(' ').toLowerCase();

  const tagOk = activeTag === 'all' || (recipe.tags || []).includes(activeTag);
  const queryOk = !query || haystack.includes(query);
  return tagOk && queryOk;
}

function renderGrid(filtered) {
  if (!filtered.length) {
    recipeGrid.innerHTML = '<div class="empty">No recipes match that search.</div>';
    return;
  }

  recipeGrid.innerHTML = filtered.map(recipe => `
    <article class="recipe-card ${recipe.id === activeRecipeId ? 'active' : ''}" data-id="${recipe.id}">
      <div class="recipe-top">
        <div>
          <h3>${recipe.title}</h3>
          <p>${recipe.summary}</p>
        </div>
        <span class="mini">${recipe.totalTime}</span>
      </div>
      <div class="card-meta">
        <span class="mini">${recipe.yield}</span>
        <span class="mini">${recipe.prepTime}</span>
        ${(recipe.tags || []).slice(0, 3).map(t => `<span class="mini">#${t}</span>`).join('')}
      </div>
    </article>
  `).join('');

  recipeGrid.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => {
      activeRecipeId = card.dataset.id;
      render();
    });
  });
}

function renderDetail(recipe) {
  if (!recipe) {
    recipeDetail.innerHTML = '<div class="empty">Select a recipe to view the cook plan.</div>';
    return;
  }

  recipeDetail.innerHTML = `
    <div class="detail-head">
      <div class="kicker">${recipe.category}</div>
      <div class="detail-title-row">
        <div>
          <h2>${recipe.title}</h2>
          <p class="detail-text">${recipe.summary}</p>
        </div>
        <div class="badge-row">
          <span class="mini">${recipe.yield}</span>
          <span class="mini">${recipe.totalTime}</span>
          <span class="mini">${recipe.prepTime}</span>
        </div>
      </div>
      <div class="detail-badges">
        ${(recipe.tags || []).map(t => badge('#' + t)).join('')}
      </div>
    </div>

    <div class="section">
      <h3>Heat setup</h3>
      <div class="zone-grid">
        ${recipe.heatZones.map(zone => `
          <div class="zone ${heatClass(zone.level)}">
            <div class="name">${zone.name}</div>
            <div class="temp">${zone.temp}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="section">
      <h3>Ingredients</h3>
      <div class="columns-2">
        ${recipe.ingredients.map(group => `
          <div class="card-box">
            <h4>${group.title}</h4>
            <ul class="bullet-list">
              ${group.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="section">
      <h3>Prep</h3>
      <div class="card-box">
        <ul class="bullet-list">
          ${recipe.prep.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="section">
      <h3>Cook timeline</h3>
      <div class="timeline">
        ${recipe.timeline.map(step => `
          <div class="step">
            <div class="step-time">${step.time}</div>
            <div>
              <h4 class="step-title">${step.title}</h4>
              <p class="step-desc">${step.desc}</p>
              <div class="step-tags">
                ${(step.tags || []).map(tag => `<span class="temp-pill ${step.heat || 'off'}">${tag}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="section">
      <h3>Doneness reference</h3>
      <table class="temp-table">
        <thead>
          <tr>
            <th>Doneness</th>
            <th>Pull temp</th>
            <th>After rest</th>
            <th>Zone 3 time</th>
          </tr>
        </thead>
        <tbody>
          ${recipe.doneness.map(row => `
            <tr>
              <td><span class="temp-pill ${row.tone}">${row.label}</span></td>
              <td class="mono">${row.pull}</td>
              <td class="mono">${row.finish}</td>
              <td>${row.zoneTime}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="section">
      <h3>Notes</h3>
      ${recipe.notes.map(note => `<div class="note">${note}</div>`).join('')}
    </div>
  `;
}

function render() {
  const filtered = RECIPES.filter(matches);
  renderFilters();
  renderGrid(filtered);

  const active = filtered.find(r => r.id === activeRecipeId) || RECIPES.find(r => r.id === activeRecipeId) || filtered[0] || RECIPES[0];
  if (active) activeRecipeId = active.id;
  renderDetail(active || null);
}

searchInput.addEventListener('input', () => {
  query = searchInput.value.trim().toLowerCase();
  render();
});

render();
