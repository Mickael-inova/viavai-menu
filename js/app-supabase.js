// =============================================
// Configuration Supabase
// =============================================
const SUPABASE_URL = 'https://lklemqdiiynkzjoadbdf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_h40__3CDWvAsAEre_YOXtw_IIYrqRJZ';

let supabaseClient;
let currentLang = 'fr';
let categories = [];
let dishes = [];
let currentCategory = null;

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

function waitForSupabase() {
  return new Promise((resolve) => {
    if (window.supabase) resolve();
    else {
      const check = setInterval(() => {
        if (window.supabase) { clearInterval(check); resolve(); }
      }, 50);
    }
  });
}

async function initApp() {
  await waitForSupabase();
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  await loadData();
  setupLangSwitch();
  renderAllergenFilter();
  renderHome();
  // renderAllergensLegend(); // Désactivé : redondant avec le filtre
}

async function loadData() {
  const { data: cats } = await supabaseClient
    .from('categories')
    .select('*')
    .eq('visible', true)
    .order('sort_order');

  const { data: dishList } = await supabaseClient
    .from('dishes')
    .select('*')
    .eq('available', true)
    .order('sort_order');

  categories = cats || [];
  dishes = dishList || [];
}

function renderHome() {
  currentCategory = null;
  const container = document.getElementById('menu-content');
  container.innerHTML = '<div class="categories-grid" id="categories-grid"></div>';

  const grid = document.getElementById('categories-grid');
  categories.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.onclick = () => selectCategory(cat.id);

    const name = cat[`name_${currentLang}`] || cat.name_fr;
    const img = cat.image_url || 'https://via.placeholder.com/400x400/184824/ffffff?text=' + encodeURIComponent(name);

    card.innerHTML = `
      <img src="${img}" alt="${name}" loading="lazy">
      <div class="overlay"><h3>${name}</h3></div>
    `;
    grid.appendChild(card);
  });
}

function selectCategory(id) {
  currentCategory = id;
  renderCategory();
}

function renderCategory() {
  const container = document.getElementById('menu-content');
  const cat = categories.find(c => c.id === currentCategory);
  if (!cat) return renderHome();

  const name = cat[`name_${currentLang}`] || cat.name_fr;
  container.innerHTML = `
    <button class="back-btn" onclick="renderHome()">← ${currentLang === 'fr' ? 'Retour' : 'Back'}</button>
    <section class="category-section">
      <h2>${name}</h2>
      <div id="dishes-container"></div>
    </section>
  `;

  const dishesContainer = document.getElementById('dishes-container');
  const catDishes = dishes.filter(d => {
    if (d.category_id !== currentCategory) return false;
    // Exclure les plats qui contiennent un allergène sélectionné
    return !(d.allergens || []).some(a => excludedAllergens.has(a));
  });

  catDishes.forEach(dish => {
    const card = document.createElement('article');
    card.className = 'dish-card';

    const allergensHtml = (dish.allergens || [])
      .map(code => {
        const info = ALLERGENS[code];
        return info ? `<span class="allergen" title="${info[currentLang]}">${info.icon} ${info[currentLang]}</span>` : '';
      })
      .join('');

    const dishName = dish[`name_${currentLang}`] || dish.name_fr;
    const desc = dish[`description_${currentLang}`] || dish.description_fr || '';

    card.innerHTML = `
      ${dish.image_url ? `<img src="${dish.image_url}" alt="${dishName}" loading="lazy">` : ''}
      <div class="dish-info">
        <div class="dish-header">
          <h3>${dishName}</h3>
          <span class="price">${Number(dish.price).toFixed(2)} €</span>
        </div>
        ${desc ? `<p class="description">${desc}</p>` : ''}
        ${allergensHtml ? `<div class="allergens"><span class="allergens-label">${currentLang === 'fr' ? 'Allergènes :' : 'Allergens:'}</span> ${allergensHtml}</div>` : ''}
      </div>
    `;
    dishesContainer.appendChild(card);
  });
}

let excludedAllergens = new Set();

function renderAllergenFilter() {
  const container = document.getElementById('filter-list');
  const filterBox = document.getElementById('allergen-filter');
  if (!container || !filterBox) return;

  container.innerHTML = '';
  Object.entries(ALLERGENS).forEach(([code, info]) => {
    const label = document.createElement('label');
    label.innerHTML = `<input type="checkbox" data-code="${code}"> ${info.icon} ${info[currentLang]}`;
    label.querySelector('input').onchange = (e) => {
      if (e.target.checked) excludedAllergens.add(code);
      else excludedAllergens.delete(code);
      if (currentCategory) renderCategory();
    };
    container.appendChild(label);
  });
  filterBox.style.display = 'block';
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
  if (currentCategory) renderCategory();
  else renderHome();
  renderAllergenFilter();
  // renderAllergensLegend(); // Désactivé : redondant avec le filtre
}

// Exposer renderHome pour le bouton retour
window.renderHome = renderHome;

initApp();
