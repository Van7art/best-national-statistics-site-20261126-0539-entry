// Page views for Statistika. Each view returns an HTML string; the router
// in main.js drops it into <main>. Charts are hand-built SVG, drawn from
// the figures in data.js — no chart library, no network, nothing fetched.

import {
  AGE_GROUPS, GDP_SERIES, HEADLINE, INFLATION_SERIES, META, PEOPLE,
  POVERTY_SERIES, PROVINCES, REGIONS, RELEASES, SECTORS, SOURCES,
  UNEMPLOYMENT_SERIES,
} from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(n, d = 1) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
}

// --- SVG helpers -----------------------------------------------------------

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet">`;
}

function niceTicks(max, n = 4) {
  const step = max / n;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  const s = nice * mag;
  const out = [];
  for (let v = 0; v <= max + 1e-9; v += s) out.push(v);
  return out;
}

// A line chart with area fill, dots and year labels.
export function lineChart(series, getY, { w = 760, h = 260, color = '#0e7c7b', unit = '', ymin = 0, title = '' } = {}) {
  const padL = 46, padR = 14, padT = 14, padB = 30;
  const vals = series.map(getY);
  const max = Math.max(...vals) * 1.08;
  const min = Math.min(ymin, ...vals);
  const x = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const ticks = niceTicks(max - min).map((t) => t + min);
  let s = svgOpen(w, h, title);
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="none"/>`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3e8ea" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b7a80">${fmt(t, t < 10 ? 1 : 0)}${unit}</text>`;
  }
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(getY(d)).toFixed(1)}`).join(' ');
  s += `<polygon points="${padL},${y(min)} ${pts} ${x(series.length - 1)},${y(min)}" fill="${color}" fill-opacity="0.10"/>`;
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((d, i) => {
    const v = getY(d);
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"><title>${d.year}: ${fmt(v, 2)}${unit}</title></circle>`;
  });
  series.forEach((d, i) => {
    if (i % 2 === 0 || i === series.length - 1) {
      s += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b7a80">${d.year}</text>`;
    }
  });
  return s + '</svg>';
}

// Vertical bars, one per item, with value labels on top.
export function barChart(items, getV, getLabel, { w = 760, h = 260, color = '#0e7c7b', unit = '', title = '' } = {}) {
  const padL = 46, padR = 10, padT = 22, padB = 30;
  const vals = items.map(getV);
  const max = Math.max(...vals) * 1.12;
  const slot = (w - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  let s = svgOpen(w, h, title);
  for (const t of niceTicks(max)) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3e8ea" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b7a80">${fmt(t, 0)}${unit}</text>`;
  }
  items.forEach((d, i) => {
    const v = getV(d);
    const cx = padL + slot * i + slot / 2;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="3" fill="${color}"><title>${esc(getLabel(d))}: ${fmt(v, 1)}${unit}</title></rect>`;
    s += `<text x="${cx}" y="${(y(v) - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#17313d">${fmt(v, 1)}${unit}</text>`;
    s += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b7a80">${esc(getLabel(d))}</text>`;
  });
  return s + '</svg>';
}

// Horizontal bars for ranked lists (provinces).
export function hbarChart(items, getV, getLabel, { w = 760, rowH = 30, color = '#0e7c7b', unit = '', title = '' } = {}) {
  const padL = 130, padR = 64, padT = 8;
  const h = padT + items.length * rowH + 8;
  const max = Math.max(...items.map(getV)) * 1.05;
  let s = svgOpen(w, h, title);
  items.forEach((d, i) => {
    const v = getV(d);
    const y = padT + i * rowH;
    const bw = ((w - padL - padR) * v) / max;
    s += `<text x="${padL - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="12" fill="#17313d">${esc(getLabel(d))}</text>`;
    s += `<rect x="${padL}" y="${y + 4}" width="${bw.toFixed(1)}" height="${rowH - 10}" rx="3" fill="${color}"><title>${esc(getLabel(d))}: ${fmt(v, 2)}${unit}</title></rect>`;
    s += `<text x="${padL + bw + 8}" y="${y + rowH / 2 + 4}" font-size="12" font-weight="600" fill="#17313d">${fmt(v, 2)}${unit}</text>`;
  });
  return s + '</svg>';
}

// --- Shared bits -----------------------------------------------------------

function kpiTiles() {
  return `<section class="kpis" aria-label="Key indicators">` + HEADLINE.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${esc(k.label)}</p>
      <p class="kpi-value">${esc(k.value)}</p>
      <p class="kpi-sub">${esc(k.sub)}</p>
      <p class="kpi-delta ${k.good ? 'up' : 'down'}">${esc(k.delta)}</p>
    </article>`).join('') + `</section>`;
}

function sourceNote(text) {
  return `<p class="src">Source: ${esc(text)}</p>`;
}

function sectionHead(kicker, title, blurb) {
  return `<header class="page-head"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${esc(blurb)}</p></header>`;
}

// --- Pages -----------------------------------------------------------------

export function homeView() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <section class="hero">
    <p class="kicker">Statistics Indonesia · BPS · Updated ${esc(META.updated)}</p>
    <h1>Indonesia in numbers.</h1>
    <p class="lede">One page for the figures people actually look up: how many of us there
    are, how the economy is doing, what things cost, and who has work. Every
    number carries its source and its year.</p>
    <p class="hero-facts"><strong>${esc(META.country)}</strong> · ${fmt(META.areaKm2, 0)} km² ·
    ${META.provinces} provinces · Capital ${esc(META.capital)} · ${esc(META.currency)}</p>
  </section>
  ${kpiTiles()}
  <section class="card">
    <h2>Gross domestic product, 2015–2025</h2>
    <p class="card-sub">Nominal GDP in billion US dollars. The economy has grown every year
    except 2020, and passed $1.4 trillion in 2024.</p>
    ${lineChart(GDP_SERIES, (d) => d.gdp, { color: '#0e7c7b', unit: '', title: 'GDP 2015 to 2025' })}
    <p class="chart-note">Growth: ${GDP_SERIES.map((d) => `${d.year} ${d.growth > 0 ? '+' : ''}${d.growth}%`).join(' · ')}</p>
    ${sourceNote('IMF World Economic Outlook, 2025–2026.')}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Where the economy comes from</h2>
      <p class="card-sub">Share of GDP by sector.</p>
      ${barChart(SECTORS, (d) => d.share, (d) => d.name.split(' ')[0], { color: '#c98a1b', unit: '%', title: 'GDP by sector' })}
      ${SECTORS.map((d) => `<p class="sector-line"><strong>${esc(d.name)}</strong> — ${d.share}% · ${esc(d.note)}</p>`).join('')}
      ${sourceNote('World Bank, 2017 estimate.')}
    </section>
    <section class="card">
      <h2>Largest provinces</h2>
      <p class="card-sub">Population in millions, mid-2024. Java holds 56% of all Indonesians.</p>
      ${hbarChart(top10, (d) => d.pop, (d) => d.name, { color: '#0e7c7b', unit: 'm', title: 'Largest provinces by population' })}
      ${sourceNote('Statistics Indonesia (BPS), 2024.')}
      <p><a class="btn" href="#/provinces">See all 38 provinces →</a></p>
    </section>
  </div>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `
      <li><span class="rel-date">${esc(r.date)}</span>
      <span class="rel-body"><strong>${esc(r.title)}</strong> — ${esc(r.detail)}
      <em>${esc(r.source)}</em></span></li>`).join('')}</ul>
  </section>`;
}

export function economyView() {
  return `
  ${sectionHead('Economy', 'A $1.4 trillion economy, growing about 5% a year.',
    'Indonesia is the world’s 16th-largest economy and Southeast Asia’s largest. Growth has held near 5% for a decade, powered by domestic consumption, manufacturing and commodities.')}
  ${kpiTiles()}
  <section class="card">
    <h2>GDP, 2015–2025</h2>
    <p class="card-sub">Nominal GDP, billion US dollars.</p>
    ${lineChart(GDP_SERIES, (d) => d.gdp, { color: '#0e7c7b', title: 'GDP 2015 to 2025' })}
    ${sourceNote('IMF World Economic Outlook.')}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>GDP per person</h2>
      <p class="card-sub">Nominal and PPP, US dollars.</p>
      <table class="data-table"><thead><tr><th>Year</th><th>Nominal</th><th>PPP</th></tr></thead><tbody>
      ${[[2015, 3330, 11100], [2018, 3890, 13100], [2020, 3900, 12600], [2022, 4730, 14900], [2024, 4958, 16558], [2025, 5060, 17660]].map((r) => `<tr><td>${r[0]}</td><td>$${fmt(r[1], 0)}</td><td>$${fmt(r[2], 0)}</td></tr>`).join('')}
      </tbody></table>
      ${sourceNote('IMF World Economic Outlook, 2025.')}
    </section>
    <section class="card">
      <h2>What it is made of</h2>
      <p class="card-sub">Share of GDP by sector.</p>
      ${barChart(SECTORS, (d) => d.share, (d) => d.name.split(' ')[0], { color: '#c98a1b', unit: '%', title: 'GDP by sector' })}
      ${sourceNote('World Bank, 2017 estimate.')}
      <p class="card-sub">Government debt is 37.7% of GDP (IMF, 2024) — well below the 60% legal ceiling — and the budget deficit stays under 3%.</p>
    </section>
  </div>`;
}

export function peopleView() {
  return `
  ${sectionHead('People', '283.5 million people, mostly young and mostly working.',
    'Indonesia is the world’s fourth most populous country. Two in three Indonesians are of working age, the median age is just over 30, and more than half now live in cities.')}
  <section class="card">
    <h2>Population by age group, 2024</h2>
    <p class="card-sub">Share of the population in each five-year band. The bulge at 10–24 is the demographic dividend.</p>
    ${barChart(AGE_GROUPS, (d) => d.share, (d) => d.group, { color: '#2b6cb0', unit: '%', title: 'Population by age group' })}
    ${sourceNote('Statistics Indonesia (BPS), 2024.')}
  </section>
  <div class="grid-2">
    ${PEOPLE.map((p) => `
    <section class="card stat-card">
      <h2>${esc(p.label)}</h2>
      <p class="big-number">${esc(p.value)}</p>
      <p class="card-sub">${esc(p.note)}</p>
      ${sourceNote(p.source + '.')}
    </section>`).join('')}
  </div>`;
}

export function pricesView() {
  return `
  ${sectionHead('Prices & jobs', 'Prices are calm, jobs are slowly improving.',
    'Inflation fell to 1.57% in 2024, its lowest in years. Unemployment is under 5% for the first time on record, and poverty has fallen every year since 2021.')}
  <div class="grid-2">
    <section class="card">
      <h2>Inflation, 2015–2025</h2>
      <p class="card-sub">Consumer prices, percent change per year. The 2022 spike followed fuel-subsidy reform.</p>
      ${lineChart(INFLATION_SERIES, (d) => d.v, { color: '#b3541e', unit: '%', title: 'Inflation 2015 to 2025' })}
      ${sourceNote('Statistics Indonesia (BPS).')}
    </section>
    <section class="card">
      <h2>Unemployment, 2015–2025</h2>
      <p class="card-sub">Open unemployment, percent of the labour force. The 2020 jump is the pandemic.</p>
      ${lineChart(UNEMPLOYMENT_SERIES, (d) => d.v, { color: '#2b6cb0', unit: '%', title: 'Unemployment 2015 to 2025' })}
      ${sourceNote('Statistics Indonesia (BPS), Sakernas.')}
    </section>
  </div>
  <section class="card">
    <h2>Poverty is falling</h2>
    <p class="card-sub">Percent of the population below the national poverty line.</p>
    ${lineChart(POVERTY_SERIES, (d) => d.v, { color: '#0e7c7b', unit: '%', title: 'Poverty rate 2015 to 2025' })}
    <p class="card-sub">24.3 million people lived below the line in September 2024, down from 25.2 million a year earlier. The line itself is about Rp 600,000 per person per month.</p>
    ${sourceNote('Statistics Indonesia (BPS).')}
  </section>`;
}

export function provincesView(state) {
  const q = (state.q || '').toLowerCase();
  const region = state.region || 'All';
  const sort = state.sort || 'pop';
  let rows = PROVINCES.filter((p) => (region === 'All' || p.region === region) && (!q || p.name.toLowerCase().includes(q)));
  rows = [...rows].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'area' ? b.area - a.area : sort === 'density' ? b.pop * 1000000 / b.area - a.pop * 1000000 / a.area : b.pop - a.pop));
  const total = rows.reduce((s, p) => s + p.pop, 0);
  return `
  ${sectionHead('Provinces', 'All 38 provinces, ranked and searchable.',
    'Java’s three big provinces hold more people than the other 35 combined. Use the search and the region chips to find a province, and click a column to sort it.')}
  <section class="card">
    <div class="controls">
      <label class="search-box">Search <input id="prov-search" type="search" placeholder="Type a province name…" value="${esc(state.q || '')}" aria-label="Search provinces"></label>
      <div class="chips" role="group" aria-label="Filter by region">
        ${REGIONS.map((r) => `<button class="chip ${r === region ? 'on' : ''}" data-region="${esc(r)}">${esc(r)}</button>`).join('')}
      </div>
    </div>
    <p class="card-sub">${rows.length} provinces shown · national total 283.5 million (BPS, 2024)</p>
    <div class="table-wrap"><table class="data-table"><thead><tr>
      <th><button class="sort ${sort === 'name' ? 'on' : ''}" data-sort="name">Province</button></th>
      <th><button class="sort ${sort === 'pop' ? 'on' : ''}" data-sort="pop">Population (m)</button></th>
      <th><button class="sort ${sort === 'area' ? 'on' : ''}" data-sort="area">Area (km²)</button></th>
      <th><button class="sort ${sort === 'density' ? 'on' : ''}" data-sort="density">Density (/km²)</button></th>
      <th>Region</th>
    </tr></thead><tbody>
    ${rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${fmt(p.pop, 2)}</td><td>${fmt(p.area, 0)}</td><td>${fmt((p.pop * 1000000) / p.area, 0)}</td><td>${esc(p.region)}</td></tr>`).join('')}
    </tbody></table></div>
    ${sourceNote('Statistics Indonesia (BPS), mid-2024 estimates, rounded.')}
  </section>`;
}

export function sourcesView() {
  return `
  ${sectionHead('Sources & methods', 'Where every number comes from.',
    'Figures are rounded for display and always dated. Where two sources disagree, the site uses the national statistical office first.')}
  <section class="card">
    <table class="data-table"><thead><tr><th>Source</th><th>What it supplies</th><th>Site</th></tr></thead><tbody>
    ${SOURCES.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.what)}</td><td>${esc(s.url)}</td></tr>`).join('')}
    </tbody></table>
    <h2>Methods</h2>
    <ul class="methods">
      <li>Population: BPS mid-year estimates, 2024; provincial figures sum to the national total.</li>
      <li>GDP: IMF World Economic Outlook; growth is real (constant-price) change.</li>
      <li>Prices: BPS consumer price index, annual average change.</li>
      <li>Jobs: BPS national labour force survey (Sakernas), February and August rounds.</li>
      <li>Poverty: BPS, national poverty line, March and September rounds.</li>
    </ul>
    <p class="card-sub">Built as a static site: no tracking, no cookies, no network requests. All figures are in the site’s own files.</p>
  </section>`;
}
