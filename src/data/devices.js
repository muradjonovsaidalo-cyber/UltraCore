export const categoriesList = [
  'Все',
  'Смартфоны',
  'Ноутбуки',
  'Настольные ПК',
  'Планшеты',
];

export const cpuComparisonCatalog = [
  {
    id: 'snapdragon-8-elite',
    name: 'Snapdragon 8 Elite',
    architecture: 'ARM64',
    cores: '8 ядер (до 4.32 ГГц)',
    score: 9.4,
  },
  {
    id: 'apple-a18-pro',
    name: 'Apple A18 Pro',
    architecture: 'ARM64',
    cores: '6 ядер (до 4.05 ГГц)',
    score: 9.3,
  },
  {
    id: 'dimensity-9400',
    name: 'MediaTek Dimensity 9400',
    architecture: 'ARM64',
    cores: '8 ядер (до 3.63 ГГц)',
    score: 9.1,
  },
  {
    id: 'dimensity-8300',
    name: 'MediaTek Dimensity 8300',
    architecture: 'ARM64',
    cores: '8 ядер (до 3.35 ГГц)',
    score: 7.5,
  },
  {
    id: 'snapdragon-7s-gen3',
    name: 'Snapdragon 7s Gen 3',
    architecture: 'ARM64',
    cores: '8 ядер (до 2.5 ГГц)',
    score: 6.8,
  },
  {
    id: 'apple-m4-ipad',
    name: 'Apple M4 (Tablet)',
    architecture: 'ARM64',
    cores: '10 ядер (до 4.4 ГГц)',
    score: 9.6,
  },
  {
    id: 'ryzen-7-8845hs',
    name: 'AMD Ryzen 7 8845HS',
    architecture: 'x86-64',
    cores: '8 ядер / 16 потоков',
    score: 8.6,
  },
  {
    id: 'core-ultra-7-155h',
    name: 'Intel Core Ultra 7 155H',
    architecture: 'x86-64',
    cores: '16 ядер / 22 потока',
    score: 8.5,
  },
  {
    id: 'core-ultra-9-285h',
    name: 'Intel Core Ultra 9 285H',
    architecture: 'x86-64',
    cores: '16 ядер / 16 потоков',
    score: 9.7,
  },
  {
    id: 'ryzen-9-8945hs',
    name: 'AMD Ryzen 9 8945HS',
    architecture: 'x86-64',
    cores: '8 ядер / 16 потоков',
    score: 9.0,
  },
  {
    id: 'ryzen-9-9950x',
    name: 'AMD Ryzen 9 9950X',
    architecture: 'x86-64',
    cores: '16 ядер / 32 потока',
    score: 10.0,
  },
  {
    id: 'core-i9-14900k',
    name: 'Intel Core i9-14900K',
    architecture: 'x86-64',
    cores: '24 ядра / 32 потока',
    score: 9.8,
  },
  {
    id: 'ryzen-5-7600',
    name: 'AMD Ryzen 5 7600',
    architecture: 'x86-64',
    cores: '6 ядер / 12 потоков',
    score: 7.9,
  },
];

export const devicesData = [
  {
    id: 1,
    name: 'NovaPhone X15 Pro',
    category: 'Смартфоны',
    deviceType: 'smartphone',
    price: 89990,
    description:
      'Шустрый флагман для тех, кто не выпускает телефон из рук. Камера уверенно снимает ночью, экран плавный, а заряда хватает на весь день.',
    fullDescription:
      'NovaPhone X15 Pro получил LTPO AMOLED-дисплей 6.7" с частотой 1–120 Гц и пиковой яркостью 2600 нит. Основной модуль камеры на 50 МП с оптической стабилизацией дополнен перископным телеобъективом 3x. Внутри установлена испарительная камера увеличенной площади, поэтому даже в тяжёлых играх корпус нагревается равномерно без резких сбросов частот.',
    specs: {
      cpu: 'Snapdragon 8 Elite',
      architecture: 'ARM64',
      ram: '16 ГБ LPDDR5X',
      storage: '512 ГБ UFS 4.0',
      extra: '6.7" AMOLED 120 Гц · 5400 мА·ч',
    },
    cpuScore: 9.4,
    thermalRating: {
      label: 'Хороший теплоотвод',
      level: 'good',
      percent: 78,
    },
    colors: [
      { name: 'Титановый чёрный', hex: '#1e2433' },
      { name: 'Кобальтовый синий', hex: '#1d4ed8' },
      { name: 'Арктический серебристый', hex: '#cbd5e1' },
    ],
  },
  {
    id: 2,
    name: 'ZenAir 14 OLED',
    category: 'Ноутбуки',
    deviceType: 'laptop',
    price: 114990,
    description:
      'Лёгкий рабочий ноутбук, который удобно носить в рюкзаке каждый день. Тихий в браузере, но спокойно тянет монтаж коротких роликов.',
    fullDescription:
      'Тонкий ультрабук весом 1.28 кг в цельнометаллическом корпусе из магниево-алюминиевого сплава. Матрица 2.8K OLED (120 Гц, 100% DCI-P3) откалибрована с завода. Одного заряда батареи на 75 Вт·ч хватает до 13 часов офисной работы, а быстрая зарядка по USB-C восполняет 50% за 30 минут.',
    specs: {
      cpu: 'AMD Ryzen 7 8845HS',
      architecture: 'x86-64',
      ram: '32 ГБ DDR5',
      storage: '1 ТБ NVMe SSD',
      extra: '14" 2.8K OLED 120 Гц · 1.28 кг',
    },
    cpuScore: 8.6,
    thermalRating: {
      label: 'Средний теплоотвод',
      level: 'medium',
      percent: 58,
    },
    colors: [
      { name: 'Графитовый серый', hex: '#334155' },
      { name: 'Лунный серебристый', hex: '#94a3b8' },
      { name: 'Тёмно-синий', hex: '#1e3a8a' },
    ],
  },
  {
    id: 3,
    name: 'TitanBook Pro 16',
    category: 'Ноутбуки',
    deviceType: 'laptop',
    price: 219990,
    description:
      'Мощная рабочая станция в алюминиевом корпусе для тяжёлого кода, 3D-сцен и игр на высоких настройках без троттлинга.',
    fullDescription:
      'TitanBook Pro 16 оснащён дискретной графикой RTX 4080 Laptop (12 ГБ, до 175 Вт) и системой охлаждения с двумя турбинами и жидким металлом на кристалле. Два слота под NVMe SSD позволяют расширить память до 8 ТБ, а порты Thunderbolt 4 и HDMI 2.1 превращают ноутбук в полноценный центр рабочего места.',
    specs: {
      cpu: 'Intel Core Ultra 9 285H',
      architecture: 'x86-64',
      ram: '64 ГБ DDR5',
      storage: '2 ТБ PCIe 4.0 SSD',
      extra: '16" Mini-LED 240 Гц · RTX 4080',
    },
    cpuScore: 9.7,
    thermalRating: {
      label: 'Отличный теплоотвод',
      level: 'excellent',
      percent: 92,
    },
    colors: [
      { name: 'Обсидиановый чёрный', hex: '#141824' },
      { name: 'Стальной серый', hex: '#475569' },
    ],
  },
  {
    id: 4,
    name: 'UltraCore Station Z',
    category: 'Настольные ПК',
    deviceType: 'pc',
    price: 289990,
    description:
      'Тихий и холодный системник с продуваемой сеткой спереди. Работает стабильно даже после нескольких часов 3D-рендера.',
    fullDescription:
      'Флагманский системный блок в корпусе формата Mid-Tower с перфорированной фронтальной панелью, 360-мм системой жидкостного охлаждения и блоком питания 1000 Вт стандарта 80+ Platinum. Внутри установлена видеокарта RTX 4090 24 ГБ. Кабель-менеджмент выполнен скрыто, а уровень шума в простое не превышает 24 дБА.',
    specs: {
      cpu: 'AMD Ryzen 9 9950X',
      architecture: 'x86-64',
      ram: '64 ГБ DDR5-6000',
      storage: '4 ТБ NVMe Gen4',
      extra: 'RTX 4090 24 ГБ · СЖО 360 мм',
    },
    cpuScore: 10,
    thermalRating: {
      label: 'Отличный теплоотвод',
      level: 'excellent',
      percent: 96,
    },
    colors: [
      { name: 'Карбоновый чёрный', hex: '#111827' },
      { name: 'Белоснежный матовый', hex: '#e2e8f0' },
    ],
  },
  {
    id: 5,
    name: 'PixelPulse Lite 5G',
    category: 'Смартфоны',
    deviceType: 'smartphone',
    price: 39990,
    description:
      'Практичный смартфон на каждый день без лишних накруток. Быстро открывает мессенджеры и карты, не греется в обычных задачах.',
    fullDescription:
      'Сбалансированная модель с плоским OLED-экраном 6.55" (120 Гц) и защитой от брызг IP68. Чистая оболочка без рекламы работает плавно, а аккумулятор 5000 мА·ч уверенно держит до двух дней умеренного использования.',
    specs: {
      cpu: 'MediaTek Dimensity 8300',
      architecture: 'ARM64',
      ram: '8 ГБ LPDDR5',
      storage: '256 ГБ UFS 3.1',
      extra: '6.55" OLED 120 Гц · IP68',
    },
    cpuScore: 7.5,
    thermalRating: {
      label: 'Средний теплоотвод',
      level: 'medium',
      percent: 62,
    },
    colors: [
      { name: 'Графитовый', hex: '#27272a' },
      { name: 'Изумрудный', hex: '#059669' },
      { name: 'Лавандовый', hex: '#7c3aed' },
    ],
  },
  {
    id: 6,
    name: 'SlatePad Pro 13',
    category: 'Планшеты',
    deviceType: 'tablet',
    price: 98990,
    description:
      'Тонкий планшет для рисования, заметок и монтажа на ходу. Яркий экран не бликует даже у окна, а корпус почти не греется.',
    fullDescription:
      'Планшет толщиной всего 5.3 мм с тандемным OLED-экраном 13 дюймов, поддержкой стилуса с минимальной задержкой и четырьмя студийными динамиками. Подходит для работы с векторной графикой, 4K-таймлайнами в дороге и чтения технической документации.',
    specs: {
      cpu: 'Apple M4 (Tablet)',
      architecture: 'ARM64',
      ram: '16 ГБ Unified',
      storage: '512 ГБ NVMe',
      extra: '13" Tandem OLED · 5.3 мм',
    },
    cpuScore: 9.6,
    thermalRating: {
      label: 'Хороший теплоотвод',
      level: 'good',
      percent: 82,
    },
    colors: [
      { name: 'Космический чёрный', hex: '#18181b' },
      { name: 'Серебристый', hex: '#cbd5e1' },
    ],
  },
  {
    id: 7,
    name: 'ApexTower Compact',
    category: 'Настольные ПК',
    deviceType: 'pc',
    price: 134990,
    description:
      'Компактный игровой ПК на столе: занимает минимум места, уверенно тянет все новинки в 2K на ультра-настройках.',
    fullDescription:
      'Сборка в корпусе Mini-ITX объёмом 15 литров с продуманным сквозным продувом снизу вверх. Процессор охлаждается башенным кулером с шестью теплотрубками, а видеокарта RTX 4070 Super обеспечивает высокий FPS в разрешении 1440p при умеренном шуме.',
    specs: {
      cpu: 'AMD Ryzen 5 7600',
      architecture: 'x86-64',
      ram: '32 ГБ DDR5-6000',
      storage: '2 ТБ NVMe Gen4',
      extra: 'RTX 4070 Super · Mini-ITX',
    },
    cpuScore: 7.9,
    thermalRating: {
      label: 'Хороший теплоотвод',
      level: 'good',
      percent: 76,
    },
    colors: [
      { name: 'Антрацит', hex: '#1f2937' },
      { name: 'Ледяной белый', hex: '#f1f5f9' },
      { name: 'Оливковый', hex: '#3f6212' },
    ],
  },
  {
    id: 8,
    name: 'AetherPhone Studio',
    category: 'Смартфоны',
    deviceType: 'smartphone',
    price: 109990,
    description:
      'Смартфон для мобильной съёмки в ProRAW и 4K 120 fps. Надёжный титановый корпус и отличная стабилизация видео.',
    fullDescription:
      'Модель ориентирована на создателей контента: три модуля по 48 МП с одинаковой цветопередачей, порт USB 3.2 Gen 2 (10 Гбит/с) для записи видео напрямую на внешний SSD и графитовая система отвода тепла, снижающая нагрев при долгой съёмке.',
    specs: {
      cpu: 'Apple A18 Pro',
      architecture: 'ARM64',
      ram: '8 ГБ LPDDR5X',
      storage: '512 ГБ NVMe',
      extra: '6.3" OLED 120 Гц · USB 10 Гбит/с',
    },
    cpuScore: 9.3,
    thermalRating: {
      label: 'Хороший теплоотвод',
      level: 'good',
      percent: 80,
    },
    colors: [
      { name: 'Пустынный титан', hex: '#a89078' },
      { name: 'Чёрный титан', hex: '#1c1917' },
      { name: 'Натуральный титан', hex: '#9ca3af' },
    ],
  },
];
