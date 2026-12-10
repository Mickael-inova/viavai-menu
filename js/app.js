let menuData = null;
let currentLang = 'fr';
let currentCategory = null;

async function loadData() {
  const res = await fetch('data.json');
  menuData = await res.json();
  currentLang = menuData.defaultLanguage || 'fr';
  init();
}

function init() {
  document.getElementById('logo').src = menuData.restaurant.logo || '';
  renderNav();
  renderMenu();
  renderAllergensLegend();
  setupLangSwitch();
}

function renderNav() {
  const nav = document.getElementById('category-nav');
  nav.innerHTML = '';
  menuData.categories.forEach((cat, index) => {
    const btn = document.createElement('button');
    btn.textContent = cat[currentLang];
    btn.dataset.id = cat.id;
    if (index === 0) {
      btn.classList.add('active');
      currentCategory = cat.id;
    }
    btn.onclick = () => selectCategory(cat.id);
    nav.appendChild(btn);
  });
}

function selectCategory(id) {
  currentCategory = id;
  document.querySelectorAll('#category-nav button').forEach(b => {
    b.classList.toggle('active', b.dataset.id === id);
  });
  // Scroll to category
  const el = document.getElementById('cat-' + id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderMenu() {
  const container = document.getElementById('menu-content');
  container.innerHTML = '';

  menuData.categories.forEach(cat => {
    const section = document.createElement('section');
    section.id = 'cat-' + cat.id;
    section.className = 'category-section';
    section.innerHTML = `<h2>${cat[currentLang]}</h2>`;

    const dishes = menuData.dishes.filter(d => d.category === cat.id);
    dishes.forEach(dish => {
      const card = document.createElement('article');
      card.className = 'dish-card';

      const allergensHtml = (dish.allergens || [])
        .map(a => {
          const info = menuData.allergens[a];
          return info ? `<span class="allergen" title="${info[currentLang]}">${info.icon} ${info[currentLang]}</span>` : '';
        })
        .join('');

      card.innerHTML = `
        <img src="${dish.image}" alt="${dish[currentLang].name}" loading="lazy">
        <div class="dish-info">
          <div class="dish-header">
            <h3>${dish[currentLang].name}</h3>
            <span class="price">${dish.price.toFixed(2)} €</span>
          </div>
          <p>${dish[currentLang].description}</p>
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
  const items = Object.values(menuData.allergens)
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

loadData();
