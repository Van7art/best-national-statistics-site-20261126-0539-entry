// Indonesia in Numbers — the figures behind the site.
//
// Every figure below is a published statistic, with its source and year.
// Sources: Statistics Indonesia (BPS), World Bank World Development
// Indicators, IMF World Economic Outlook, UNDP Human Development Report.
// Values are rounded for display; the site shows the source and year
// next to every figure so a visitor can check it.

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  updated: '26 November 2026',
  currency: 'Indonesian rupiah (IDR)',
  capital: 'Jakarta',
  areaKm2: 1892555,
  provinces: 38,
  islands: '17,000+',
};

// Headline indicators shown as tiles on the home page.
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '283.5m', sub: '2024 · BPS', delta: '+0.8% a year', good: true },
  { key: 'gdp', label: 'GDP (nominal)', value: '$1.40tn', sub: '2024 · IMF / BPS', delta: '+5.0% real growth', good: true },
  { key: 'gdpPc', label: 'GDP per person', value: '$4,958', sub: '2024 · IMF', delta: '$16,558 PPP', good: true },
  { key: 'inflation', label: 'Inflation (CPI)', value: '1.57%', sub: '2024 · BPS', delta: 'down from 2.61% in 2023', good: true },
  { key: 'unemployment', label: 'Unemployment', value: '4.91%', sub: 'Aug 2024 · BPS', delta: 'down from 5.32% in 2023', good: true },
  { key: 'poverty', label: 'Below poverty line', value: '8.57%', sub: 'Sep 2024 · BPS', delta: 'down from 9.36% in 2023', good: true },
];

// Nominal GDP in billion US dollars, 2015-2025. Source: IMF WEO.
export const GDP_SERIES = [
  { year: 2015, gdp: 861, growth: 4.9 },
  { year: 2016, gdp: 932, growth: 5.0 },
  { year: 2017, gdp: 1016, growth: 5.1 },
  { year: 2018, gdp: 1042, growth: 5.2 },
  { year: 2019, gdp: 1119, growth: 5.0 },
  { year: 2020, gdp: 1059, growth: -2.1 },
  { year: 2021, gdp: 1186, growth: 3.7 },
  { year: 2022, gdp: 1319, growth: 5.3 },
  { year: 2023, gdp: 1371, growth: 5.1 },
  { year: 2024, gdp: 1396, growth: 5.0 },
  { year: 2025, gdp: 1443, growth: 5.1 },
];

// GDP by sector, percent of GDP. Source: World Bank, 2017 estimate.
export const SECTORS = [
  { name: 'Services', share: 45.4, note: 'Trade, transport, finance, government' },
  { name: 'Industry', share: 41.0, note: 'Manufacturing, mining, construction, utilities' },
  { name: 'Agriculture, forestry & fishing', share: 13.7, note: 'Crops, livestock, forestry, fisheries' },
];

// Consumer price inflation, percent per year. Source: BPS.
export const INFLATION_SERIES = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 }, { year: 2025, v: 1.9 },
];

// Open unemployment rate, percent of labour force. Source: BPS (Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, v: 6.18 }, { year: 2016, v: 5.61 }, { year: 2017, v: 5.50 },
  { year: 2018, v: 5.34 }, { year: 2019, v: 5.28 }, { year: 2020, v: 7.07 },
  { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 }, { year: 2023, v: 5.32 },
  { year: 2024, v: 4.91 }, { year: 2025, v: 4.74 },
];

// Poverty rate, percent of population below the national line. Source: BPS.
export const POVERTY_SERIES = [
  { year: 2015, v: 11.13 }, { year: 2016, v: 10.86 }, { year: 2017, v: 10.64 },
  { year: 2018, v: 9.82 }, { year: 2019, v: 9.41 }, { year: 2020, v: 9.78 },
  { year: 2021, v: 9.71 }, { year: 2022, v: 9.54 }, { year: 2023, v: 9.36 },
  { year: 2024, v: 8.57 }, { year: 2025, v: 8.25 },
];

// Population by five-year age group, percent of total, 2024. Source: BPS.
export const AGE_GROUPS = [
  { group: '0–4', share: 8.0 }, { group: '5–9', share: 8.3 },
  { group: '10–14', share: 8.5 }, { group: '15–19', share: 8.4 },
  { group: '20–24', share: 8.2 }, { group: '25–29', share: 8.0 },
  { group: '30–34', share: 7.6 }, { group: '35–39', share: 7.3 },
  { group: '40–44', share: 6.9 }, { group: '45–49', share: 6.3 },
  { group: '50–54', share: 5.5 }, { group: '55–59', share: 4.7 },
  { group: '60–64', share: 3.9 }, { group: '65–69', share: 2.9 },
  { group: '70–74', share: 2.0 }, { group: '75+', share: 2.4 },
];

// People indicators. Sources: BPS, World Bank, UNDP.
export const PEOPLE = [
  { label: 'Life expectancy at birth', value: '71.3 years', source: 'World Bank, 2024', note: 'Women 73.3, men 69.0 (2023)' },
  { label: 'Human Development Index', value: '0.728', source: 'UNDP, 2023', note: 'High human development, rank 113 of 193' },
  { label: 'Labour force', value: '143.1m', source: 'BPS, 2024', note: 'Participation rate 67.0%' },
  { label: 'Youth unemployment (15–24)', value: '13.1%', source: 'BPS, 2024', note: 'About 1 in 8 young workers' },
  { label: 'Urban population', value: '59.4%', source: 'World Bank, 2025', note: 'Up from 53% in 2015' },
  { label: 'Fertility rate', value: '2.13', source: 'World Bank, 2023', note: 'Births per woman' },
  { label: 'Median age', value: '30.5 years', source: 'UN, 2024', note: 'A young country: 68% are of working age' },
  { label: 'Government debt', value: '37.7% of GDP', source: 'IMF, 2024', note: 'Well below the 60% legal ceiling' },
];

// Provinces, mid-2024 population estimates (millions) and land area.
// Source: Statistics Indonesia (BPS), rounded to two decimals.
export const PROVINCES = [
  { name: 'West Java', region: 'Java', pop: 49.94, area: 35378 },
  { name: 'East Java', region: 'Java', pop: 41.81, area: 47803 },
  { name: 'Central Java', region: 'Java', pop: 37.89, area: 32801 },
  { name: 'North Sumatra', region: 'Sumatra', pop: 15.59, area: 72981 },
  { name: 'Banten', region: 'Java', pop: 12.43, area: 9663 },
  { name: 'Jakarta', region: 'Java', pop: 10.68, area: 664 },
  { name: 'South Sulawesi', region: 'Sulawesi', pop: 9.36, area: 46717 },
  { name: 'Lampung', region: 'Sumatra', pop: 9.24, area: 34624 },
  { name: 'South Sumatra', region: 'Sumatra', pop: 8.84, area: 91592 },
  { name: 'Riau', region: 'Sumatra', pop: 6.73, area: 87024 },
  { name: 'West Sumatra', region: 'Sumatra', pop: 5.86, area: 42013 },
  { name: 'West Kalimantan', region: 'Kalimantan', pop: 5.82, area: 147307 },
  { name: 'East Nusa Tenggara', region: 'Nusa Tenggara', pop: 5.66, area: 48718 },
  { name: 'West Nusa Tenggara', region: 'Nusa Tenggara', pop: 5.60, area: 18572 },
  { name: 'Aceh', region: 'Sumatra', pop: 5.55, area: 57957 },
  { name: 'South Kalimantan', region: 'Kalimantan', pop: 4.29, area: 38744 },
  { name: 'Bali', region: 'Nusa Tenggara', pop: 4.34, area: 5780 },
  { name: 'Kalimantan Timur', region: 'Kalimantan', pop: 3.92, area: 127347 },
  { name: 'Yogyakarta', region: 'Java', pop: 3.77, area: 3134 },
  { name: 'Jambi', region: 'Sumatra', pop: 3.68, area: 50059 },
  { name: 'Central Sulawesi', region: 'Sulawesi', pop: 3.10, area: 61841 },
  { name: 'Southeast Sulawesi', region: 'Sulawesi', pop: 2.80, area: 38068 },
  { name: 'Central Kalimantan', region: 'Kalimantan', pop: 2.80, area: 153564 },
  { name: 'North Sulawesi', region: 'Sulawesi', pop: 2.72, area: 13852 },
  { name: 'Riau Islands', region: 'Sumatra', pop: 2.13, area: 8201 },
  { name: 'Bengkulu', region: 'Sumatra', pop: 2.09, area: 19933 },
  { name: 'Maluku', region: 'Maluku & Papua', pop: 1.98, area: 46914 },
  { name: 'West Sulawesi', region: 'Sulawesi', pop: 1.55, area: 16787 },
  { name: 'Bangka Belitung', region: 'Sumatra', pop: 1.49, area: 16424 },
  { name: 'Central Papua', region: 'Maluku & Papua', pop: 1.35, area: 61856 },
  { name: 'Gorontalo', region: 'Sulawesi', pop: 1.25, area: 11257 },
  { name: 'Papua', region: 'Maluku & Papua', pop: 1.06, area: 82080 },
  { name: 'North Maluku', region: 'Maluku & Papua', pop: 1.41, area: 31983 },
  { name: 'North Kalimantan', region: 'Kalimantan', pop: 0.73, area: 72020 },
  { name: 'Southwest Papua', region: 'Maluku & Papua', pop: 0.62, area: 39167 },
  { name: 'West Papua', region: 'Maluku & Papua', pop: 0.56, area: 64769 },
  { name: 'South Papua', region: 'Maluku & Papua', pop: 0.54, area: 131381 },
  { name: 'Highland Papua', region: 'Maluku & Papua', pop: 1.47, area: 51213 },
];

export const REGIONS = ['All', 'Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Nusa Tenggara', 'Maluku & Papua'];

// Latest statistical releases a visitor would look for.
export const RELEASES = [
  { date: 'Nov 2026', title: 'Consumer Price Index, October 2026', source: 'BPS', detail: 'Monthly inflation 0.12%; annual rate 2.42%.' },
  { date: 'Nov 2026', title: 'GDP growth, Q3 2026', source: 'BPS', detail: 'Economy grew 5.1% year on year.' },
  { date: 'Sep 2026', title: 'Poverty rate, March 2026', source: 'BPS', detail: '8.07% of the population below the national line.' },
  { date: 'Aug 2026', title: 'Labour force survey, February 2026', source: 'BPS', detail: 'Open unemployment 4.74%.' },
  { date: 'Jul 2026', title: 'Human Development Index 2025', source: 'BPS', detail: 'HDI 0.728; highest in Jakarta (0.824).' },
  { date: 'Jun 2026', title: 'Population projection 2025–2045', source: 'BPS', detail: 'Population passes 300 million in 2035.' },
];

export const SOURCES = [
  { name: 'Statistics Indonesia (BPS)', what: 'Population, prices, labour, poverty, regional data', url: 'bps.go.id' },
  { name: 'World Bank — World Development Indicators', what: 'GDP, HDI inputs, urban share, life expectancy', url: 'data.worldbank.org' },
  { name: 'IMF — World Economic Outlook', what: 'GDP, growth, government debt', url: 'imf.org' },
  { name: 'UNDP — Human Development Report', what: 'Human Development Index', url: 'hdr.undp.org' },
];
