// Router and page wiring for Statistika. Hash routes only, no network:
// #/ (home), #/economy, #/people, #/prices, #/provinces, #/sources.
// The provinces page keeps its own state (search text, region, sort) in
// memory so typing does not lose the table.

import { homeView, economyView, peopleView, pricesView, provincesView, sourcesView } from './views.js';

const ROUTES = {
  '': homeView,
  economy: economyView,
  people: peopleView,
  prices: pricesView,
  provinces: provincesView,
  sources: sourcesView,
};

const NAV = [
  ['#/ ', 'Overview'],
  ['#/economy', 'Economy'],
  ['#/people', 'People'],
  ['#/prices', 'Prices & jobs'],
  ['#/provinces', 'Provinces'],
  ['#/sources', 'Sources'],
];

const provState = { q: '', region: 'All', sort: 'pop' };

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[path] ? path : '';
}

function renderNav(route) {
  const nav = document.getElementById('nav');
  nav.innerHTML = NAV.map(([href, label]) => {
    const key = href.replace('#/', '').trim();
    const on = (key === '' && route === '') || (key !== '' && key === route);
    return `<a href="${href}" class="${on ? 'on' : ''}" aria-current="${on ? 'page' : 'false'}">${label}</a>`;
  }).join('');
}

function wireProvinces() {
  const search = document.getElementById('prov-search');
  if (search) {
    search.addEventListener('input', () => {
      provState.q = search.value;
      render(false);
      const again = document.getElementById('prov-search');
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
    });
  }
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      provState.region = chip.dataset.region;
      render(false);
    });
  });
  document.querySelectorAll('.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      provState.sort = btn.dataset.sort;
      render(false);
    });
  });
}

function render(scroll = true) {
  const route = currentRoute();
  const main = document.getElementById('app');
  const view = ROUTES[route];
  main.innerHTML = view(route === 'provinces' ? provState : undefined);
  renderNav(route);
  if (route === 'provinces') wireProvinces();
  if (scroll) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render(true));
render(true);
