const SMARTPHONES_URL = 'https://dummyjson.com/products/category/smartphones';
const LAPTOPS_URL = 'https://dummyjson.com/products/category/laptops';
const TABLETS_URL = 'https://dummyjson.com/products/category/tablets';
const RATES_URL = 'https://open.er-api.com/v6/latest/USD';

// Готовый список для выпадающего меню (проверенные ориентиры Geekbench 6)
export const GEEKBENCH_DB = [
  // Ноутбуки и ПК
  {
    id: 'm1-pro',
    match: ['apple m1 pro', 'm1 pro'],
    name: 'Apple M1 Pro (10-core)',
    architecture: 'ARM64',
    singleCore: 2409,
    multiCore: 12440,
    segment: 'Ноутбук',
  },
  {
    id: 'i9-12900h',
    match: ['i9-12900h', '12900h'],
    name: 'Intel Core i9-12900H',
    architecture: 'x86-64',
    singleCore: 2426,
    multiCore: 11894,
    segment: 'Ноутбук',
  },
  {
    id: 'i7-1360p',
    match: ['i7-1360p', '1360p'],
    name: 'Intel Core i7-1360P',
    architecture: 'x86-64',
    singleCore: 2463,
    multiCore: 10125,
    segment: 'Ноутбук',
  },
  {
    id: 'i5-12400',
    match: ['i5-12400', '12400f', '12400'],
    name: 'Intel Core i5-12400',
    architecture: 'x86-64',
    singleCore: 2245,
    multiCore: 9788,
    segment: 'ПК',
  },
  {
    id: 'r5-5600',
    match: ['ryzen 5 5600', '5600x', '5600'],
    name: 'AMD Ryzen 5 5600',
    architecture: 'x86-64',
    singleCore: 2091,
    multiCore: 9081,
    segment: 'ПК',
  },
  {
    id: 'i7-1065g7',
    match: ['i7-1065g7', '1065g7'],
    name: 'Intel Core i7-1065G7',
    architecture: 'x86-64',
    singleCore: 1564,
    multiCore: 4410,
    segment: 'Ноутбук',
  },
  {
    id: 'i7-8550u',
    match: ['i7-8550u', '8550u'],
    name: 'Intel Core i7-8550U',
    architecture: 'x86-64',
    singleCore: 1296,
    multiCore: 3419,
    segment: 'Ноутбук',
  },
  // Планшеты и смартфоны
  {
    id: 'a15',
    match: ['a15 bionic', 'apple a15', 'a15'],
    name: 'Apple A15 Bionic',
    architecture: 'ARM64',
    singleCore: 2332,
    multiCore: 5661,
    segment: 'Мобильный',
  },
  {
    id: 'sd8g1',
    match: ['snapdragon 8 gen 1', '8 gen 1'],
    name: 'Snapdragon 8 Gen 1',
    architecture: 'ARM64',
    singleCore: 1720,
    multiCore: 4300,
    segment: 'Мобильный',
  },
  {
    id: 'exynos-9820',
    match: ['exynos 9820', '9820'],
    name: 'Samsung Exynos 9820',
    architecture: 'ARM64',
    singleCore: 1008,
    multiCore: 2710,
    segment: 'Мобильный',
  },
  {
    id: 'a11',
    match: ['a11 bionic', 'apple a11', 'a11'],
    name: 'Apple A11 Bionic',
    architecture: 'ARM64',
    singleCore: 1093,
    multiCore: 1828,
    segment: 'Мобильный',
  },
  {
    id: 'sd662',
    match: ['snapdragon 662', '662'],
    name: 'Qualcomm Snapdragon 662',
    architecture: 'ARM64',
    singleCore: 311,
    multiCore: 1397,
    segment: 'Мобильный',
  },
];

// Расширенная база для ручного ввода своего CPU (по Enter)
const EXTENDED_CPU_DB = [
  ...GEEKBENCH_DB,
  {
    match: ['i9-14900k', '14900k', '14900kf', '14900'],
    name: 'Intel Core i9-14900K',
    architecture: 'x86-64',
    singleCore: 3100,
    multiCore: 21500,
  },
  {
    match: ['i7-14700k', '14700k', '14700kf', '14700'],
    name: 'Intel Core i7-14700K',
    architecture: 'x86-64',
    singleCore: 2950,
    multiCore: 19800,
  },
  {
    match: ['i5-14600k', '14600k', '14600kf'],
    name: 'Intel Core i5-14600K',
    architecture: 'x86-64',
    singleCore: 2850,
    multiCore: 16800,
  },
  {
    match: ['i9-13900k', '13900k', '13900h'],
    name: 'Intel Core i9-13900K',
    architecture: 'x86-64',
    singleCore: 2980,
    multiCore: 20400,
  },
  {
    match: ['i7-13700k', '13700k', '13700kf', '13700h', '13700'],
    name: 'Intel Core i7-13700K',
    architecture: 'x86-64',
    singleCore: 2850,
    multiCore: 17800,
  },
  {
    match: ['i5-13600k', '13600k', '13600kf'],
    name: 'Intel Core i5-13600K',
    architecture: 'x86-64',
    singleCore: 2720,
    multiCore: 15800,
  },
  {
    match: ['i5-13400', '13400f', '13400'],
    name: 'Intel Core i5-13400',
    architecture: 'x86-64',
    singleCore: 2450,
    multiCore: 12100,
  },
  {
    match: ['i7-12700k', '12700k', '12700f', '12700h', '12700'],
    name: 'Intel Core i7-12700',
    architecture: 'x86-64',
    singleCore: 2520,
    multiCore: 14600,
  },
  {
    match: ['i5-12500h', '12500h', 'i5-12600k', '12600k'],
    name: 'Intel Core i5-12600K',
    architecture: 'x86-64',
    singleCore: 2550,
    multiCore: 13200,
  },
  {
    match: ['i3-12100', '12100f', '12100', 'i3-13100', '13100f'],
    name: 'Intel Core i3-12100',
    architecture: 'x86-64',
    singleCore: 2150,
    multiCore: 6900,
  },
  {
    match: ['i5-11400', '11400f', '11400h', '11400'],
    name: 'Intel Core i5-11400',
    architecture: 'x86-64',
    singleCore: 1920,
    multiCore: 7600,
  },
  {
    match: ['i5-10400', '10400f', '10400'],
    name: 'Intel Core i5-10400',
    architecture: 'x86-64',
    singleCore: 1620,
    multiCore: 6400,
  },
  {
    match: ['i5-9400', '9400f', '9400'],
    name: 'Intel Core i5-9400F',
    architecture: 'x86-64',
    singleCore: 1420,
    multiCore: 5100,
  },
  {
    match: ['i5-8400', '8400', 'i7-8700', '8700k', '8700'],
    name: 'Intel Core i7-8700',
    architecture: 'x86-64',
    singleCore: 1580,
    multiCore: 6200,
  },
  {
    match: ['ultra 9', '285h', '185h'],
    name: 'Intel Core Ultra 9',
    architecture: 'x86-64',
    singleCore: 2800,
    multiCore: 16500,
  },
  {
    match: ['ultra 7', '155h', '258v'],
    name: 'Intel Core Ultra 7 155H',
    architecture: 'x86-64',
    singleCore: 2450,
    multiCore: 12900,
  },
  {
    match: ['ultra 5', '125h'],
    name: 'Intel Core Ultra 5 125H',
    architecture: 'x86-64',
    singleCore: 2250,
    multiCore: 10900,
  },
  {
    match: ['ryzen 9 9950x', '9950x'],
    name: 'AMD Ryzen 9 9950X',
    architecture: 'x86-64',
    singleCore: 3350,
    multiCore: 21800,
  },
  {
    match: ['ryzen 7 7800x3d', '7800x3d'],
    name: 'AMD Ryzen 7 7800X3D',
    architecture: 'x86-64',
    singleCore: 2740,
    multiCore: 15100,
  },
  {
    match: ['ryzen 5 7600', '7600x', '7500f', '7600'],
    name: 'AMD Ryzen 5 7600',
    architecture: 'x86-64',
    singleCore: 2800,
    multiCore: 13200,
  },
  {
    match: ['ryzen 7 8845hs', '8845hs', '7840hs'],
    name: 'AMD Ryzen 7 8845HS',
    architecture: 'x86-64',
    singleCore: 2550,
    multiCore: 12600,
  },
  {
    match: ['ryzen 9 5900x', '5900x', '5950x'],
    name: 'AMD Ryzen 9 5900X',
    architecture: 'x86-64',
    singleCore: 2250,
    multiCore: 14100,
  },
  {
    match: ['ryzen 7 5800x', '5800x', '5800x3d', '5700x'],
    name: 'AMD Ryzen 7 5800X',
    architecture: 'x86-64',
    singleCore: 2180,
    multiCore: 11200,
  },
  {
    match: ['ryzen 5 5500', '5500', '4600h', '4600g'],
    name: 'AMD Ryzen 5 5500',
    architecture: 'x86-64',
    singleCore: 1850,
    multiCore: 7900,
  },
  {
    match: ['ryzen 5 3600', '3600x', '3600'],
    name: 'AMD Ryzen 5 3600',
    architecture: 'x86-64',
    singleCore: 1620,
    multiCore: 6900,
  },
  {
    match: ['ryzen 3 3200g', 'ryzen 3', '3100', '3300x'],
    name: 'AMD Ryzen 3',
    architecture: 'x86-64',
    singleCore: 1250,
    multiCore: 3900,
  },
  {
    match: ['m4 max', 'm4 pro', 'apple m4', 'm4'],
    name: 'Apple M4',
    architecture: 'ARM64',
    singleCore: 3750,
    multiCore: 14800,
  },
  {
    match: ['m3 max', 'm3 pro', 'apple m3', 'm3'],
    name: 'Apple M3',
    architecture: 'ARM64',
    singleCore: 3100,
    multiCore: 12100,
  },
  {
    match: ['m2 pro', 'apple m2', 'm2'],
    name: 'Apple M2',
    architecture: 'ARM64',
    singleCore: 2600,
    multiCore: 9800,
  },
  {
    match: ['apple m1', 'm1'],
    name: 'Apple M1',
    architecture: 'ARM64',
    singleCore: 2350,
    multiCore: 8300,
  },
  {
    match: ['a18 pro', 'a18'],
    name: 'Apple A18 Pro',
    architecture: 'ARM64',
    singleCore: 3400,
    multiCore: 8500,
  },
  {
    match: ['a17 pro', 'a17'],
    name: 'Apple A17 Pro',
    architecture: 'ARM64',
    singleCore: 2950,
    multiCore: 7200,
  },
  {
    match: ['a16 bionic', 'a16'],
    name: 'Apple A16 Bionic',
    architecture: 'ARM64',
    singleCore: 2620,
    multiCore: 6750,
  },
  {
    match: ['a14 bionic', 'a14'],
    name: 'Apple A14 Bionic',
    architecture: 'ARM64',
    singleCore: 2050,
    multiCore: 4850,
  },
  {
    match: ['a13 bionic', 'a13'],
    name: 'Apple A13 Bionic',
    architecture: 'ARM64',
    singleCore: 1750,
    multiCore: 4050,
  },
  {
    match: ['a12 bionic', 'a12'],
    name: 'Apple A12 Bionic',
    architecture: 'ARM64',
    singleCore: 1380,
    multiCore: 3100,
  },
  {
    match: ['8 elite', 'snapdragon 8 elite'],
    name: 'Snapdragon 8 Elite',
    architecture: 'ARM64',
    singleCore: 3100,
    multiCore: 9400,
  },
  {
    match: ['8 gen 3', 'snapdragon 8 gen 3'],
    name: 'Snapdragon 8 Gen 3',
    architecture: 'ARM64',
    singleCore: 2250,
    multiCore: 6850,
  },
  {
    match: ['8 gen 2', 'snapdragon 8 gen 2'],
    name: 'Snapdragon 8 Gen 2',
    architecture: 'ARM64',
    singleCore: 1980,
    multiCore: 5300,
  },
  {
    match: ['snapdragon 888', '888'],
    name: 'Snapdragon 888',
    architecture: 'ARM64',
    singleCore: 1320,
    multiCore: 3680,
  },
  {
    match: ['snapdragon 870', '870'],
    name: 'Snapdragon 870',
    architecture: 'ARM64',
    singleCore: 1120,
    multiCore: 3420,
  },
  {
    match: ['snapdragon 865+', '865+', '865 plus'],
    name: 'Snapdragon 865+',
    architecture: 'ARM64',
    singleCore: 1060,
    multiCore: 3250,
  },
  {
    match: ['snapdragon 865', '865'],
    name: 'Snapdragon 865',
    architecture: 'ARM64',
    singleCore: 980,
    multiCore: 3050,
  },
  {
    match: ['snapdragon 855', '855'],
    name: 'Snapdragon 855',
    architecture: 'ARM64',
    singleCore: 820,
    multiCore: 2560,
  },
  {
    match: ['dimensity 9400', '9400'],
    name: 'MediaTek Dimensity 9400',
    architecture: 'ARM64',
    singleCore: 2850,
    multiCore: 8800,
  },
  {
    match: ['dimensity 8300', '8300'],
    name: 'MediaTek Dimensity 8300',
    architecture: 'ARM64',
    singleCore: 1450,
    multiCore: 4550,
  },
  {
    match: ['dimensity 800u', '800u'],
    name: 'MediaTek Dimensity 800U',
    architecture: 'ARM64',
    singleCore: 685,
    multiCore: 1850,
  },
  {
    match: ['exynos 2400', '2400'],
    name: 'Samsung Exynos 2400',
    architecture: 'ARM64',
    singleCore: 2150,
    multiCore: 6700,
  },
  {
    match: ['exynos 8895', '8895'],
    name: 'Samsung Exynos 8895',
    architecture: 'ARM64',
    singleCore: 510,
    multiCore: 1480,
  },
  {
    match: ['snapdragon 712', '712'],
    name: 'Qualcomm Snapdragon 712',
    architecture: 'ARM64',
    singleCore: 384,
    multiCore: 1420,
  },
];

// Реальные характеристики под конкретные модели DummyJSON
const EXACT_SPECS_MAP = [
  {
    match: 'macbook pro 14',
    cpu: 'Apple M1 Pro',
    architecture: 'ARM64',
    ram: '16 ГБ Unified',
    storage: '512 ГБ SSD',
    cpuScore: 8.9,
    multiCore: 12440,
    singleCore: 2409,
    thermalLabel: 'Отличный',
    thermalLevel: 'excellent',
    thermalPercent: 90,
  },
  {
    match: 'asus zenbook pro dual screen',
    cpu: 'Intel Core i9-12900H',
    architecture: 'x86-64',
    ram: '32 ГБ DDR5',
    storage: '1 ТБ NVMe SSD',
    cpuScore: 9.1,
    multiCore: 11894,
    singleCore: 2426,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 77,
  },
  {
    match: 'huawei matebook x pro',
    cpu: 'Intel Core i7-1360P',
    architecture: 'x86-64',
    ram: '16 ГБ LPDDR5',
    storage: '1 ТБ NVMe SSD',
    cpuScore: 8.4,
    multiCore: 10125,
    singleCore: 2463,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 68,
  },
  {
    match: 'lenovo yoga 920',
    cpu: 'Intel Core i7-8550U',
    architecture: 'x86-64',
    ram: '16 ГБ DDR4',
    storage: '512 ГБ NVMe SSD',
    cpuScore: 5.2,
    multiCore: 3419,
    singleCore: 1296,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 65,
  },
  {
    match: 'dell xps 13 9300',
    cpu: 'Intel Core i7-1065G7',
    architecture: 'x86-64',
    ram: '16 ГБ LPDDR4X',
    storage: '512 ГБ NVMe SSD',
    cpuScore: 5.8,
    multiCore: 4410,
    singleCore: 1564,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 74,
  },
  {
    match: 'ipad mini 2021',
    cpu: 'Apple A15 Bionic',
    architecture: 'ARM64',
    ram: '4 ГБ',
    storage: '64 ГБ NVMe',
    cpuScore: 6.2,
    multiCore: 5661,
    singleCore: 2332,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 80,
  },
  {
    match: 'galaxy tab s8 plus',
    cpu: 'Snapdragon 8 Gen 1',
    architecture: 'ARM64',
    ram: '8 ГБ LPDDR5',
    storage: '128 ГБ UFS 3.1',
    cpuScore: 5.4,
    multiCore: 4300,
    singleCore: 1720,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 78,
  },
  {
    match: 'galaxy tab white',
    cpu: 'Qualcomm Snapdragon 662',
    architecture: 'ARM64',
    ram: '4 ГБ',
    storage: '64 ГБ',
    cpuScore: 3.6,
    multiCore: 1397,
    singleCore: 311,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 76,
  },
  {
    match: 'iphone 13 pro',
    cpu: 'Apple A15 Bionic',
    architecture: 'ARM64',
    ram: '6 ГБ LPDDR4X',
    storage: '256 ГБ NVMe',
    cpuScore: 6.2,
    multiCore: 5661,
    singleCore: 2332,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 78,
  },
  {
    match: 'iphone x',
    cpu: 'Apple A11 Bionic',
    architecture: 'ARM64',
    ram: '3 ГБ LPDDR4X',
    storage: '64 ГБ NVMe',
    cpuScore: 4.1,
    multiCore: 1828,
    singleCore: 1093,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 63,
  },
  {
    match: 'galaxy s10',
    cpu: 'Samsung Exynos 9820',
    architecture: 'ARM64',
    ram: '8 ГБ LPDDR4X',
    storage: '128 ГБ UFS 2.1',
    cpuScore: 4.6,
    multiCore: 2710,
    singleCore: 1008,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 65,
  },
  {
    match: 'galaxy s8',
    cpu: 'Samsung Exynos 8895',
    architecture: 'ARM64',
    ram: '4 ГБ LPDDR4X',
    storage: '64 ГБ UFS 2.1',
    cpuScore: 3.4,
    multiCore: 1480,
    singleCore: 510,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 64,
  },
  {
    match: 'oppo f19 pro plus',
    cpu: 'MediaTek Dimensity 800U',
    architecture: 'ARM64',
    ram: '8 ГБ LPDDR4X',
    storage: '128 ГБ UFS 2.1',
    cpuScore: 4.2,
    multiCore: 1850,
    singleCore: 685,
    thermalLabel: 'Хороший',
    thermalLevel: 'good',
    thermalPercent: 74,
  },
  {
    match: 'realme xt',
    cpu: 'Snapdragon 712',
    architecture: 'ARM64',
    ram: '6 ГБ',
    storage: '64 ГБ',
    cpuScore: 3.8,
    multiCore: 1420,
    singleCore: 384,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 68,
  },
];

const FEATURED_PHONES = [
  'iphone 13 pro',
  'iphone x',
  'galaxy s10',
  'galaxy s8',
  'oppo f19 pro plus',
  'realme xt',
];

const DEFAULT_COLORS = [
  { name: 'Чёрный', hex: '#18181b' },
  { name: 'Серебристый', hex: '#d4d4d8' },
  { name: 'Графитовый', hex: '#52525b' },
];

export const CPU_REFERENCE_LIST = GEEKBENCH_DB;

function findExactSpecs(title) {
  const lower = (title || '').toLowerCase();
  const matched = EXACT_SPECS_MAP.find((entry) => lower.includes(entry.match));
  if (matched) return matched;

  return {
    cpu: 'Уточняется',
    architecture: 'Не указана',
    ram: '—',
    storage: '—',
    cpuScore: 5.0,
    multiCore: null,
    singleCore: null,
    thermalLabel: 'Средний',
    thermalLevel: 'medium',
    thermalPercent: 65,
  };
}

function mapApiProduct(item, categoryKey) {
  const hw = findExactSpecs(item.title);
  const categoryLabels = {
    smartphones: 'Смартфоны',
    laptops: 'Ноутбуки',
    tablets: 'Планшеты',
  };

  return {
    id: `api-${item.id}`,
    name: item.title,
    brand: item.brand || 'UltraCore',
    category: categoryLabels[categoryKey],
    priceUsd: Math.round(item.price),
    rating: item.rating || 4.5,
    image: item.thumbnail,
    images: item.images?.length ? item.images : [item.thumbnail],
    description: item.description,
    specs: {
      cpu: hw.cpu,
      architecture: hw.architecture,
      ram: hw.ram,
      storage: hw.storage,
    },
    cpuScore: hw.cpuScore,
    benchmark:
      hw.multiCore && hw.singleCore
        ? { multiCore: hw.multiCore, singleCore: hw.singleCore }
        : null,
    thermalRating: {
      label: hw.thermalLabel,
      level: hw.thermalLevel,
      percent: hw.thermalPercent,
    },
    colors: DEFAULT_COLORS,
    source: 'api',
  };
}

export async function fetchLiveCatalog() {
  const [phonesRes, laptopsRes, tabletsRes] = await Promise.all([
    fetch(SMARTPHONES_URL),
    fetch(LAPTOPS_URL),
    fetch(TABLETS_URL),
  ]);

  if (!phonesRes.ok || !laptopsRes.ok || !tabletsRes.ok) {
    throw new Error('Не удалось загрузить каталог из API');
  }

  const [phonesData, laptopsData, tabletsData] = await Promise.all([
    phonesRes.json(),
    laptopsRes.json(),
    tabletsRes.json(),
  ]);

  const laptops = (laptopsData.products || []).map((item) =>
    mapApiProduct(item, 'laptops')
  );
  const tablets = (tabletsData.products || []).map((item) =>
    mapApiProduct(item, 'tablets')
  );
  const phones = (phonesData.products || [])
    .filter((item) =>
      FEATURED_PHONES.some((key) => item.title.toLowerCase().includes(key))
    )
    .map((item) => mapApiProduct(item, 'smartphones'));

  return [...laptops, ...tablets, ...phones];
}

export async function fetchCurrencyRates() {
  const response = await fetch(RATES_URL);
  if (!response.ok) {
    throw new Error('Не удалось получить курсы валют');
  }
  const data = await response.json();
  return {
    USD: 1,
    UZS: Math.round(data.rates?.UZS || 12800),
    RUB: Number((data.rates?.RUB || 90).toFixed(2)),
    EUR: Number((data.rates?.EUR || 0.92).toFixed(2)),
    updatedAt: data.time_last_update_utc || '',
  };
}

function estimateCustomCpu(query) {
  const q = query.toLowerCase();

  if (/snapdragon\s*865\+|865\s*\+|865\s*plus/.test(q)) {
    return { architecture: 'ARM64', singleCore: 1060, multiCore: 3250 };
  }
  if (/snapdragon\s*870|870/.test(q)) {
    return { architecture: 'ARM64', singleCore: 1120, multiCore: 3420 };
  }
  if (/snapdragon\s*865|865/.test(q)) {
    return { architecture: 'ARM64', singleCore: 980, multiCore: 3050 };
  }
  if (/snapdragon\s*888|888/.test(q)) {
    return { architecture: 'ARM64', singleCore: 1320, multiCore: 3680 };
  }
  if (/snapdragon\s*855|855/.test(q)) {
    return { architecture: 'ARM64', singleCore: 820, multiCore: 2560 };
  }
  if (/snapdragon\s*845|845/.test(q)) {
    return { architecture: 'ARM64', singleCore: 560, multiCore: 1920 };
  }
  if (/snapdragon\s*8\s*elite|8\s*elite/.test(q)) {
    return { architecture: 'ARM64', singleCore: 3100, multiCore: 9400 };
  }
  if (/snapdragon\s*8\s*gen\s*3|8\s*gen\s*3/.test(q)) {
    return { architecture: 'ARM64', singleCore: 2250, multiCore: 6850 };
  }
  if (/snapdragon\s*8\s*gen\s*2|8\s*gen\s*2/.test(q)) {
    return { architecture: 'ARM64', singleCore: 1980, multiCore: 5300 };
  }
  if (/snapdragon\s*7|778g|7\+\s*gen/.test(q)) {
    return { architecture: 'ARM64', singleCore: 950, multiCore: 2950 };
  }
  if (/snapdragon\s*6|snapdragon\s*4/.test(q)) {
    return { architecture: 'ARM64', singleCore: 420, multiCore: 1450 };
  }
  if (/i9|ryzen\s*9|ultra\s*9/.test(q)) {
    return { architecture: 'x86-64', singleCore: 2800, multiCore: 17500 };
  }
  if (/i7|ryzen\s*7|ultra\s*7/.test(q)) {
    return { architecture: 'x86-64', singleCore: 2450, multiCore: 13200 };
  }
  if (/i5|ryzen\s*5|ultra\s*5/.test(q)) {
    return { architecture: 'x86-64', singleCore: 2050, multiCore: 8800 };
  }
  if (/i3|ryzen\s*3/.test(q)) {
    return { architecture: 'x86-64', singleCore: 1650, multiCore: 5400 };
  }
  if (/pentium|celeron|athlon/.test(q)) {
    return { architecture: 'x86-64', singleCore: 900, multiCore: 2200 };
  }
  if (/apple\s*m|m1|m2|m3|m4/.test(q)) {
    return { architecture: 'ARM64', singleCore: 2600, multiCore: 10500 };
  }
  if (/dimensity\s*9|exynos\s*24|tensor\s*g4/.test(q)) {
    return { architecture: 'ARM64', singleCore: 2100, multiCore: 6400 };
  }
  if (/dimensity|exynos|tensor/.test(q)) {
    return { architecture: 'ARM64', singleCore: 1200, multiCore: 3400 };
  }
  if (/helio/.test(q)) {
    return { architecture: 'ARM64', singleCore: 420, multiCore: 1350 };
  }

  let hash = 0;
  for (let i = 0; i < q.length; i += 1) {
    hash = (hash * 31 + q.charCodeAt(i)) % 1000;
  }
  return {
    architecture: 'x86-64 / ARM64',
    singleCore: 1100 + (hash % 900),
    multiCore: 3200 + hash * 4,
  };
}

export async function fetchCpuInfo(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) {
    throw new Error('Введите название процессора');
  }

  const lower = cleanQuery.toLowerCase();
  const knownBench = EXTENDED_CPU_DB.find((item) =>
    item.match.some((alias) => lower.includes(alias))
  );

  const fallbackBench = knownBench || estimateCustomCpu(cleanQuery);

  let wikiData = null;
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      `${cleanQuery} processor CPU`
    )}&srlimit=1&format=json&origin=*`;
    const searchRes = await fetch(searchUrl);
    if (searchRes.ok) {
      const searchJson = await searchRes.json();
      const topHit = searchJson.query?.search?.[0];
      if (topHit) {
        const summaryRes = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            topHit.title.replace(/ /g, '_')
          )}`
        );
        if (summaryRes.ok) {
          wikiData = await summaryRes.json();
        }
      }
    }
  } catch {
    wikiData = null;
  }

  return {
    name: knownBench?.name || cleanQuery,
    description:
      wikiData?.extract ||
      'Справочные данные для быстрого сравнения производительности в UltraCore.',
    architecture: fallbackBench.architecture,
    multiCore: fallbackBench.multiCore,
    singleCore: fallbackBench.singleCore,
    isEstimated: !knownBench,
    wikiUrl: wikiData?.content_urls?.desktop?.page || null,
    geekbenchSearchUrl: `https://browser.geekbench.com/search?q=${encodeURIComponent(
      cleanQuery
    )}`,
  };
}
