import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import * as api from '../services/api';

const GEEKBENCH_DB = api.GEEKBENCH_DB || {};
const estimateCustomCpu = api.estimateCustomCpu || null;
const fetchCpuInfo = api.fetchCpuInfo || null;

const CATEGORY_LABELS = {
  smartphones: 'СМАРТФОНЫ',
  laptops: 'НОУТБУКИ',
  tablets: 'ПЛАНШЕТЫ',
  pcs: 'ПК',
};

const PRESET_CPUS = [
  { name: 'Apple M1 Pro (10-core)', single: 2409, multi: 12440, kind: 'Ноутбук' },
  { name: 'Intel Core i9-12900H', single: 2426, multi: 11894, kind: 'Ноутбук' },
  { name: 'Intel Core i7-1360P', single: 2463, multi: 10125, kind: 'Ноутбук' },
  { name: 'Intel Core i5-12400', single: 2245, multi: 9788, kind: 'ПК' },
  { name: 'AMD Ryzen 5 5600', single: 2091, multi: 9081, kind: 'ПК' },
  { name: 'Apple A15 Bionic', single: 2332, multi: 5661, kind: 'Смартфон' },
  { name: 'Intel Core i7-1065G7', single: 1564, multi: 4410, kind: 'Ноутбук' },
  { name: 'Snapdragon 8 Gen 1', single: 1720, multi: 4300, kind: 'Смартфон' },
  { name: 'Intel Core i7-8550U', single: 1296, multi: 3419, kind: 'Ноутбук' },
  { name: 'Samsung Exynos 9820', single: 1008, multi: 2710, kind: 'Смартфон' },
  { name: 'Apple A11 Bionic', single: 1093, multi: 1828, kind: 'Смартфон' },
  { name: 'Qualcomm Snapdragon 662', single: 311, multi: 1397, kind: 'Смартфон' },
];

const COLOR_OPTIONS = [
  { id: 'black', label: 'Чёрный', hex: '#18181b' },
  { id: 'silver', label: 'Серебристый', hex: '#d4d4d8' },
  { id: 'graphite', label: 'Графитовый', hex: '#52525b' },
];

function lookupBench(cpuName) {
  if (!cpuName) return null;
  const raw = String(cpuName).toLowerCase().trim();
  const clean = raw.replace(/\([^)]*\)/g, '').trim();

  if (GEEKBENCH_DB && typeof GEEKBENCH_DB === 'object') {
    for (const [key, val] of Object.entries(GEEKBENCH_DB)) {
      const k = key.toLowerCase();
      if (raw.includes(k) || clean.includes(k) || k.includes(clean)) {
        if (val && (val.multi || val.multiCore)) {
          return {
            name: cpuName,
            single: Number(
              val.single ||
                val.singleCore ||
                Math.round((val.multi || val.multiCore) * 0.25)
            ),
            multi: Number(val.multi || val.multiCore),
            estimated: false,
          };
        }
      }
    }
  }

  const presetHit = PRESET_CPUS.find((item) => {
    const k = item.name.toLowerCase();
    return raw.includes(k) || clean.includes(k) || k.includes(clean);
  });
  if (presetHit) return { ...presetHit, estimated: false };

  if (typeof estimateCustomCpu === 'function') {
    const est = estimateCustomCpu(cpuName);
    if (est && (est.multi || est.multiCore)) {
      return {
        name: est.name || cpuName,
        single: Number(
          est.single ||
            est.singleCore ||
            Math.round((est.multi || est.multiCore) * 0.28)
        ),
        multi: Number(est.multi || est.multiCore),
        estimated: true,
      };
    }
  }

  return null;
}

export default function ProductPage() {
  const { id } = useParams();
  const store = useStore();
  const {
    products = [],
    theme = 'light',
    favorites = [],
    toggleFavorite,
    addToCart,
    compareIds = [],
    toggleCompare,
    formatPrice,
    resolveProductBenchmark,
  } = store;

  const isDark = theme === 'dark';

  const product = useMemo(
    () => products.find((p) => String(p.id) === String(id)),
    [products, id]
  );

  const images = useMemo(() => {
    if (!product) return [];
    const list = [
      product.thumbnail,
      product.image,
      ...(Array.isArray(product.images) ? product.images : []),
    ].filter(Boolean);
    return Array.from(new Set(list));
  }, [product]);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);

  const [compareMode, setCompareMode] = useState('preset');
  const [selectedPresetName, setSelectedPresetName] = useState(PRESET_CPUS[1].name);
  const [customInput, setCustomInput] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const [customLoading, setCustomLoading] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    setSelectedColor(COLOR_OPTIONS[0]);
    setCustomInput('');
    setCustomResult(null);
  }, [id]);

  if (!product) {
    return (
      <div style={{ maxWidth: '900px', margin: '48px auto', padding: '0 20px' }}>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginBottom: '18px',
            color: isDark ? '#9ca3af' : '#525866',
            fontWeight: 600,
          }}
        >
          ← Назад к каталогу
        </Link>
        <div
          style={{
            padding: '40px 24px',
            borderRadius: '18px',
            background: isDark ? 'rgba(22, 25, 33, 0.92)' : 'rgba(255, 255, 255, 0.95)',
            border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(17,24,39,0.1)',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 8px' }}>Товар не найден</h2>
          <p style={{ margin: 0, color: isDark ? '#9ca3af' : '#525866' }}>
            Возможно, он был удалён или каталог ещё загружается.
          </p>
        </div>
      </div>
    );
  }

  const productTitle = product.name || product.title || 'Устройство';
  const productPriceUsd =
    Number(product.priceUsd ?? product.price ?? product.basePrice ?? 0) || 0;

  const isFav = favorites.some((fid) => String(fid) === String(product.id));
  const isInCompare = compareIds.some((cid) => String(cid) === String(product.id));

  const cpuTitle = product.cpu || product.processor || product.specs?.cpu || 'Не указан';
  const ramText = product.ram || product.specs?.ram || '8 ГБ';
  const storageText = product.storage || product.specs?.storage || '256 ГБ SSD';
  const coolingScore = Number(product.coolingScore) || (product.category === 'laptops' ? 77 : 82);
  const coolingLabel =
    product.cooling ||
    (coolingScore >= 80 ? `Отличный (${coolingScore}%)` : `Хороший (${coolingScore}%)`);

  const productBench =
    (typeof resolveProductBenchmark === 'function' ? resolveProductBenchmark(product) : null) ||
    lookupBench(cpuTitle) || {
      name: cpuTitle,
      single: Number(product.geekbenchSingle) || 1200,
      multi: Number(product.geekbenchMulti) || 3200,
      estimated: true,
    };

  const multiScore = Number(productBench.multi || productBench.multiCore || 0);
  const singleScore = Number(productBench.single || productBench.singleCore || 0);
  const pricePer1k =
    multiScore > 0 && productPriceUsd > 0
      ? Math.round((productPriceUsd / multiScore) * 1000)
      : null;

  const displayPrice = (valueUsd) => {
    const num = Number(valueUsd);
    if (!Number.isFinite(num)) return '$0';
    if (typeof formatPrice === 'function') {
      const formatted = formatPrice(num);
      if (formatted && !String(formatted).toLowerCase().includes('nan') && !String(formatted).toLowerCase().includes('не число')) {
        return formatted;
      }
    }
    return `$${num.toLocaleString('ru-RU')}`;
  };

  // Оценка и описание товара
  const rawRating = Number(product.rating);
  const rating =
    Number.isFinite(rawRating) && rawRating > 0
      ? Math.min(5, Math.max(0, rawRating))
      : 4.6;
  const fullStars = Math.round(rating);
  const reviewsCount =
    Array.isArray(product.reviews) && product.reviews.length > 0
      ? product.reviews.length
      : null;
  const description =
    product.description?.trim() ||
    `${productTitle} — сбалансированное устройство в своей категории для работы, учёбы и повседневных задач.`;

  const presetCpu = PRESET_CPUS.find((c) => c.name === selectedPresetName) || PRESET_CPUS[0];
  const rivalCpu = compareMode === 'preset' ? presetCpu : customResult?.bench || null;
  const maxMulti = Math.max(multiScore || 1, Number(rivalCpu?.multi || 0), 1);

  const handleCustomSearch = async (e) => {
    if (e) e.preventDefault();
    const q = customInput.trim();
    if (!q) return;

    setCustomLoading(true);
    const localBench = lookupBench(q) || {
      name: q,
      single: 1450,
      multi: 4100,
      estimated: true,
    };

    let info = null;
    try {
      if (typeof fetchCpuInfo === 'function') {
        info = await fetchCpuInfo(q);
      }
    } catch {
      info = null;
    }

    setCustomResult({
      query: q,
      bench: {
        ...localBench,
        name: info?.title || localBench.name || q,
      },
      summary: info?.extract || info?.description || '',
      wikiUrl:
        info?.url ||
        `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(q)}`,
    });
    setCustomLoading(false);
  };

  // Стили с учётом темы
  const textMain = isDark ? '#f3f4f6' : '#111827';
  const textMuted = isDark ? '#9ca3af' : '#525866';
  const cardBg = isDark ? 'rgba(22, 25, 33, 0.92)' : 'rgba(255, 255, 255, 0.96)';
  const borderCol = isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(17, 24, 39, 0.1)';
  const dividerCol = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(17, 24, 39, 0.08)';
  const softShadow = isDark ? '0 10px 28px rgba(0, 0, 0, 0.35)' : '0 8px 24px rgba(0, 0, 0, 0.05)';
  const primaryBg = isDark ? '#f5f5f5' : '#111111';
  const primaryText = isDark ? '#111111' : '#ffffff';

  const specRows = [
    ['Процессор', cpuTitle],
    ['Оперативная память', ramText],
    ['Накопитель', storageText],
    [
      'Geekbench 6 (Single / Multi)',
      `${singleScore.toLocaleString('ru-RU')} / ${multiScore.toLocaleString('ru-RU')}`,
    ],
    pricePer1k != null ? ['Цена за 1000 баллов Multi-Core', displayPrice(pricePer1k)] : null,
    ['Теплоотвод корпуса', coolingLabel],
  ].filter(Boolean);

  return (
    <div
      style={{
        maxWidth: '1160px',
        margin: '0 auto',
        padding: '24px 20px 64px',
        color: textMain,
      }}
    >
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '18px',
          fontSize: '14px',
          fontWeight: 600,
          color: textMuted,
          textDecoration: 'none',
        }}
      >
        ← Назад к каталогу
      </Link>

      {/* Основная 2-колоночная сетка */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
          alignItems: 'start',
        }}
      >
        {/* Левая колонка: фото + миниатюры + оценка и описание */}
        <div>
          <div
            style={{
              background: isDark ? 'rgba(22, 25, 33, 0.92)' : '#ffffff',
              border: borderCol,
              borderRadius: '18px',
              padding: '28px',
              minHeight: '320px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: softShadow,
            }}
          >
            {images[activeImg] && (
              <img
                src={images[activeImg]}
                alt={productTitle}
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            )}
          </div>

          {images.length > 1 && (
            <div
              style={{
                display: 'flex',
                gap: '10px',
                marginTop: '14px',
                flexWrap: 'wrap',
              }}
            >
              {images.slice(0, 5).map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  style={{
                    width: '68px',
                    height: '68px',
                    padding: '6px',
                    borderRadius: '12px',
                    background: isDark ? 'rgba(22, 25, 33, 0.92)' : '#ffffff',
                    border: idx === activeImg ? '2px solid #2563eb' : borderCol,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={`${productTitle} ${idx + 1}`}
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Блок: Оценка товара и описание (прямо под миниатюрами) */}
          <div
            style={{
              marginTop: '16px',
              padding: '18px 20px',
              borderRadius: '16px',
              background: cardBg,
              border: borderCol,
              boxShadow: softShadow,
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: textMuted,
                    marginBottom: '4px',
                  }}
                >
                  Оценка товара
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1 }}>
                    {rating.toFixed(1)}
                  </span>
                  <span style={{ fontSize: '14px', color: textMuted }}>/ 5</span>
                  <span style={{ fontSize: '18px', letterSpacing: '2px', color: '#f59e0b' }}>
                    {'★'.repeat(fullStars)}
                    <span style={{ color: isDark ? '#374151' : '#d1d5db' }}>
                      {'★'.repeat(5 - fullStars)}
                    </span>
                  </span>
                </div>
              </div>

              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(22, 163, 74, 0.1)',
                  color: isDark ? '#4ade80' : '#15803d',
                }}
              >
                {reviewsCount ? `${reviewsCount} отзывов` : 'Высокий рейтинг'}
              </span>
            </div>

            <div style={{ height: '1px', background: dividerCol }} />

            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
                Описание товара
              </div>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.55, color: textMuted }}>
                {description}
              </p>
            </div>

            {(product.brand || product.stock != null || product.warrantyInformation) && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {product.brand && (
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
                    }}
                  >
                    Бренд: {product.brand}
                  </span>
                )}
                {product.stock != null && (
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
                    }}
                  >
                    В наличии: {product.stock} шт.
                  </span>
                )}
                {product.warrantyInformation && (
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
                    }}
                  >
                    {product.warrantyInformation}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Правая колонка: заголовок, цена, цвет, характеристики, кнопки */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: '#2563eb',
              textTransform: 'uppercase',
            }}
          >
            {CATEGORY_LABELS[product.category] || product.category || 'КАТАЛОГ'}
            {product.brand ? ` · ${product.brand}` : ''}
          </div>

          <h1 style={{ margin: 0, fontSize: '30px', fontWeight: 800, lineHeight: 1.2 }}>
            {productTitle}
          </h1>

          <div style={{ fontSize: '28px', fontWeight: 800 }}>
            {displayPrice(productPriceUsd)}
          </div>

          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: textMuted }}>
            {description}
          </p>

          <div>
            <div style={{ fontSize: '13px', color: textMuted, marginBottom: '10px' }}>
              Цвет корпуса: <strong style={{ color: textMain }}>{selectedColor.label}</strong>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {COLOR_OPTIONS.map((color) => {
                const active = color.id === selectedColor.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '10px',
                      background: cardBg,
                      color: textMain,
                      border: active ? '1.5px solid #2563eb' : borderCol,
                      fontWeight: active ? 700 : 500,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: color.hex,
                        display: 'inline-block',
                      }}
                    />
                    {color.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Таблица характеристик */}
          <div
            style={{
              background: cardBg,
              border: borderCol,
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: softShadow,
            }}
          >
            {specRows.map(([label, val], idx) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '13px 18px',
                  fontSize: '14px',
                  borderBottom: idx === specRows.length - 1 ? 'none' : `1px solid ${dividerCol}`,
                }}
              >
                <span style={{ color: textMuted }}>{label}</span>
                <strong style={{ textAlign: 'right' }}>{val}</strong>
              </div>
            ))}
          </div>

          {/* Кнопки действий */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() =>
                addToCart && addToCart({ ...product, selectedColor: selectedColor.label })
              }
              style={{
                flex: '1 1 160px',
                padding: '12px 18px',
                borderRadius: '12px',
                border: 'none',
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              В корзину
            </button>

            <button
              type="button"
              onClick={() => toggleCompare && toggleCompare(product.id)}
              style={{
                padding: '12px 16px',
                borderRadius: '12px',
                border: isInCompare ? '1.5px solid #2563eb' : borderCol,
                background: cardBg,
                color: isInCompare ? '#2563eb' : textMain,
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              {isInCompare ? 'В сравнении' : 'К сравнению'}
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite && toggleFavorite(product.id)}
              style={{
                padding: '12px 16px',
                borderRadius: '12px',
                border: borderCol,
                background: cardBg,
                color: isFav ? '#e11d48' : textMain,
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              {isFav ? '♥ В избранном' : '♡ В избранное'}
            </button>
          </div>
        </div>
      </div>

      {/* Сравнение процессоров (Geekbench 6) */}
      <div
        style={{
          marginTop: '28px',
          padding: '24px',
          borderRadius: '18px',
          background: cardBg,
          border: borderCol,
          boxShadow: softShadow,
        }}
      >
        <h2 style={{ margin: '0 0 6px', fontSize: '22px', fontWeight: 800 }}>
          Сравнение процессоров (Geekbench 6)
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: '14px', color: textMuted }}>
          Сравнение ведётся в баллах Geekbench 6 Multi-Core. Ввод своего процессора отправляется
          только по нажатию <strong>Enter</strong> или кнопки «Найти».
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <button
            type="button"
            onClick={() => setCompareMode('preset')}
            style={{
              padding: '8px 14px',
              borderRadius: '10px',
              border: compareMode === 'preset' ? '1.5px solid #2563eb' : borderCol,
              background: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
              color: compareMode === 'preset' ? '#2563eb' : textMain,
              fontWeight: compareMode === 'preset' ? 700 : 500,
              cursor: 'pointer',
            }}
          >
            Проверенный список
          </button>

          <button
            type="button"
            onClick={() => setCompareMode('custom')}
            style={{
              padding: '8px 14px',
              borderRadius: '10px',
              border: compareMode === 'custom' ? '1.5px solid #2563eb' : borderCol,
              background: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
              color: compareMode === 'custom' ? '#2563eb' : textMain,
              fontWeight: compareMode === 'custom' ? 700 : 500,
              cursor: 'pointer',
            }}
          >
            Свой процессор
          </button>
        </div>

        {compareMode === 'preset' ? (
          <select
            value={selectedPresetName}
            onChange={(e) => setSelectedPresetName(e.target.value)}
            style={{
              width: '100%',
              maxWidth: '420px',
              padding: '10px 14px',
              borderRadius: '10px',
              border: borderCol,
              background: isDark ? '#111318' : '#ffffff',
              color: textMain,
              fontSize: '14px',
            }}
          >
            {PRESET_CPUS.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.kind}) — {c.multi.toLocaleString('ru-RU')} pts
              </option>
            ))}
          </select>
        ) : (
          <form
            onSubmit={handleCustomSearch}
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
          >
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Например: Snapdragon 865+, Ryzen 7 5800H, Apple M2"
              style={{
                flex: '1 1 260px',
                padding: '10px 14px',
                borderRadius: '10px',
                border: borderCol,
                background: isDark ? '#111318' : '#ffffff',
                color: textMain,
                fontSize: '14px',
              }}
            />
            <button
              type="submit"
              disabled={customLoading}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                border: 'none',
                background: primaryBg,
                color: primaryText,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {customLoading ? 'Поиск...' : 'Найти'}
            </button>
          </form>
        )}

        {compareMode === 'custom' && customResult && (
          <div
            style={{
              marginTop: '14px',
              padding: '14px 16px',
              borderRadius: '12px',
              background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(17,24,39,0.04)',
              border: borderCol,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '6px',
              }}
            >
              <strong>{customResult.bench.name}</strong>
              <span style={{ fontSize: '12px', fontWeight: 700, color: textMuted }}>
                GEEKBENCH 6 MULTI: {Number(customResult.bench.multi).toLocaleString('ru-RU')} PTS
              </span>
            </div>
            {customResult.summary && (
              <p style={{ margin: '0 0 8px', fontSize: '13px', color: textMuted, lineHeight: 1.5 }}>
                {customResult.summary}
              </p>
            )}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '13px' }}>
              <a
                href={customResult.wikiUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#2563eb' }}
              >
                Статья на Wikipedia →
              </a>
              <a
                href={`https://browser.geekbench.com/search?q=${encodeURIComponent(customResult.query)}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#2563eb' }}
              >
                Открыть тесты на Geekbench Browser →
              </a>
            </div>
          </div>
        )}

        {/* Полосы сравнения */}
        {rivalCpu && (
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                <span>
                  {productTitle} ({cpuTitle})
                </span>
                <span>{multiScore.toLocaleString('ru-RU')} pts</span>
              </div>
              <div
                style={{
                  height: '10px',
                  borderRadius: '999px',
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.max(4, Math.round((multiScore / maxMulti) * 100))}%`,
                    background: '#2563eb',
                    borderRadius: '999px',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                <span>{rivalCpu.name}</span>
                <span>{Number(rivalCpu.multi).toLocaleString('ru-RU')} pts</span>
              </div>
              <div
                style={{
                  height: '10px',
                  borderRadius: '999px',
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.max(4, Math.round((Number(rivalCpu.multi) / maxMulti) * 100))}%`,
                    background: primaryBg,
                    borderRadius: '999px',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
