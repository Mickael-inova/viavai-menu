// =============================================
// Configuration Supabase
// Remplace ces valeurs par celles de ton projet
// =============================================
const SUPABASE_URL = 'https://lklemqdiiynkzjoadbdf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_h40__3CDWvAsAEre_YOXtw_IIYrqRJZ';

// Charger la librairie Supabase
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
script.onload = initApp;
document.head.appendChild(script);

let supabase;
let currentLang = 'fr';
let categories = [];
let dishes = [];

// Mapping des allergènes (codes utilisés dans la carte Via Vai)
const ALLERGENS = {
  gluten:     { fr: 'Gluten', en: 'Gluten', icon: '🌾' },
  crustaces:  { fr: 'Crustacés', en: 'Crustaceans', icon: '🦐' },
  oeuf:       { fr: 'Œufs', en: 'Eggs', icon: '🥚' },
  poisson:    { fr: 'Poisson', en: 'Fish', icon: '🐟' },
  arachide:   { fr: 'Arachides', en: 'Peanuts', icon: '🥜' },
  soja:       { fr: 'Soja', en: 'Soy', icon: '🫘' },
  lactose:    { fr: 'Lactose', en: 'Milk', icon: '🥛' },
  'fruits-coque': { fr: 'Fruits à coque', en: 'Tree nuts', icon: '🌰' },
  celeri:     { fr: 'Céleri', en: 'Celery', icon: '🌿' },
  moutarde:   { fr: 'Moutarde', en: 'Mustard', icon: '🟡' },
  sesame:     { fr: 'Sésame', en: 'Sesame', icon: '⚪' },
  sulfites:   { fr: 'Sulfites', en: 'Sulphites', icon: '🍷' },
  mollusques: { fr: 'Mollusques', en: 'Molluscs', icon: '🦑' }
};

async function initApp() {
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  await loadData();
  setupLangSwitch();
  renderNav();
  renderMenu();
  renderAllergensLegend();
}

async function loadData() {
  const { data: cats } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');

  const { data: dishList } = await supabase
    .from('dishes')
    .select('*')
    .eq('available', true)
    .order('sort_order');

  categories = cats || [];
  dishes = dishList || [];
}

function renderNav() {
  const nav = document.getElementById('category-nav');
  nav.innerHTML = '';
  categories.forEach((cat, index) => {
    const btn = document.createElement('button');
    btn.textContent = cat[`name_${currentLang}`] || cat.name_fr;
    btn.dataset.id = cat.id;
    if (index === 0) btn.classList.add('active');
    btn.onclick = () => selectCategory(cat.id);
    nav.appendChild(btn);
  });
}

function selectCategory(id) {
  document.querySelectorAll('#category-nav button').forEach(b => {
    b.classList.toggle('active', b.dataset.id === id);
  });
  const el = document.getElementById('cat-' + id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderMenu() {
  const container = document.getElementById('menu-content');
  container.innerHTML = '';

  categories.forEach(cat => {
    const section = document.createElement('section');
    section.id = 'cat-' + cat.id;
    section.className = 'category-section';
    section.innerHTML = `<h2>${cat[`name_${currentLang}`] || cat.name_fr}</h2>`;

    const catDishes = dishes.filter(d => d.category_id === cat.id);
    catDishes.forEach(dish => {
      const card = document.createElement('article');
      card.className = 'dish-card';

      const allergensHtml = (dish.allergens || [])
        .map(code => {
          const info = ALLERGENS[code];
          return info ? `<span class="allergen" title="${info[currentLang]}">${info.icon} ${info[currentLang]}</span>` : '';
        })
        .join('');

      const name = dish[`name_${currentLang}`] || dish.name_fr;
      const desc = dish[`description_${currentLang}`] || dish.description_fr || '';

      card.innerHTML = `
        ${dish.image_url ? `<img src="${dish.image_url}" alt="${name}" loading="lazy">` : ''}
        <div class="dish-info">
          <div class="dish-header">
            <h3>${name}</h3>
            <span class="price">${Number(dish.price).toFixed(2)} €</span>
          </div>
          ${desc ? `<p>${desc}</p>` : ''}
          <div class="allergens">${allergensHtml}</div>
        </div>
      `;
      section.appendChild(card);
    });

    container.appendChild(section);
  });
}

function renderAllergensLegend() {
  const legend = document.getElementById('allergens-legend');
  const items = Object.values(ALLERGENS)
    .map(a => `<span>${a.icon} ${a[currentLang]}</span>`)
    .join('');
  legend.innerHTML = `
    <h3>${currentLang === 'fr' ? 'Légende des allergènes' : 'Allergen legend'}</h3>
    <div class="legend-items">${items}</div>
  `;
}

function setupLangSwitch() {
  document.getElementById('btn-fr').onclick = () => switchLang('fr');
  document.getElementById('btn-en').onclick = () => switchLang('en');
}

function switchLang(lang) {
  currentLang = lang;
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  renderNav();
  renderMenu();
  renderAllergensLegend();
}
