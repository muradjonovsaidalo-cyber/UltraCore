import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore, resolveProductBenchmark } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['Все', 'Смартфоны', 'Ноутбуки', 'Настольные ПК', 'Планшеты'];

const SCENARIOS = [
  { id: 'all', label: 'Любая задача' },
  { id: 'study', label: 'Учёба и браузер' },
  { id: 'work', label: 'Код и монтаж' },
  { id: 'gaming', label: 'Игры и тяжёлая нагрузка' },
  { id: 'compact', label: 'Компактный на каждый день' },
];

function getScenarioMatch(product, scenarioId) {
  const bench = resolveProductBenchmark(product);
  const ramText = (product.specs?.ram || '').toLowerCase();
  const ramGb = parseInt(ramText, 10) || 4;

  if (scenarioId === 'study') {
    if (bench.multiCore >= 2500 && product.priceUsd <= 1300) {
      return 'Хороший баланс цены и автономности для учёбы и работы с документами';
    }
    return null;
  }

  if (scenarioId === 'work') {
    if (bench.multiCore >= 9000 || ramGb >= 16) {
      return 'Высокая многопоточная мощность и запас ОЗУ для кода и монтажа';
    }
    return null;
  }

  if (scenarioId === 'gaming') {
    if (bench.multiCore >= 4300 && product.thermalRating.percent >= 74) {
      return 'Достойное охлаждение и запас производительности под нагрузкой';
    }
    return null;
  }

  if (scenarioId === 'compact') {
    if (
      product.category === 'Смартфоны' ||
      product.category === 'Планшеты'
    ) {
      return 'Удобно брать с собой каждый день';
    }
    return null;
  }

  return '';
}

function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-block skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton-block skeleton-line short" />
        <div className="skeleton-block skeleton-line" />
        <div className="skeleton-block skeleton-line mid" />
        <div className="skeleton-block skeleton-btn-row" />
      </div>
    </div>
  );
}

function HomePage() {
  const { products, loading, apiError, ratesStatus, formatPrice, compareIds } =
    useStore();

  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [scenario, setScenario] = useState('all');
  const [maxBudgetUsd, setMaxBudgetUsd] = useState(2500);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products
      .map((item) => {
        const matchCat =
          selectedCategory === 'Все' || item.category === selectedCategory;
        const matchQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.specs.cpu.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        const matchBudget = !showPicker || item.priceUsd <= Number(maxBudgetUsd);
        const reason =
          showPicker && scenario !== 'all'
            ? getScenarioMatch(item, scenario)
            : '';

        if (!matchCat || !matchQuery || !matchBudget) return null;
        if (showPicker && scenario !== 'all' && !reason) return null;

        return { item, reason };
      })
      .filter(Boolean);
  }, [products, selectedCategory, searchQuery, showPicker, scenario, maxBudgetUsd]);

  return (
    <div className="container page-wrap">
      <section className="hero-section">
        <div className="hero-text">
          <p className="eyebrow">Каталог и сравнение техники</p>
          <h1 className="hero-heading">
            Сравните железо, проверьте охлаждение и выберите устройство без переплаты.
          </h1>
          <p className="hero-lead">
            <strong>UltraCore</strong> создан для тех, кто выбирает смартфон,
            планшет или ноутбук для работы, учёбы и игр. Данные каталога приходят
            напрямую из API, цены пересчитываются по живому курсу валют, а модели
            можно сравнивать по производительности и выгоде.
          </p>
          <div className="hero-actions">
            <a href="#catalog" className="btn-solid">
              Смотреть каталог
            </a>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setShowPicker((prev) => !prev);
                const el = document.getElementById('catalog');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {showPicker ? 'Скрыть подбор' : 'Подобрать под задачи'}
            </button>
            {compareIds.length > 0 && (
              <Link to="/compare" className="btn-outline">
                Открыть сравнение ({compareIds.length})
              </Link>
            )}
          </div>
        </div>

        <div className="hero-facts">
          <div className="fact-item">
            <span className="fact-label">Источник каталога</span>
            <strong className="fact-value">DummyJSON API</strong>
          </div>
          <div className="fact-item">
            <span className="fact-label">Курс валют</span>
            <strong className="fact-value">
              {ratesStatus === 'ready'
                ? 'Обновлён онлайн'
                : ratesStatus === 'loading'
                ? 'Загрузка...'
                : 'Резервный курс'}
            </strong>
          </div>
          <div className="fact-item">
            <span className="fact-label">Доступно моделей</span>
            <strong className="fact-value">{products.length}</strong>
          </div>
        </div>
      </section>

      <section id="catalog" className="catalog-section">
        {showPicker && (
          <div className="picker-panel">
            <div className="picker-head">
              <div>
                <h3>Подбор устройства за 10 секунд</h3>
                <p className="muted-text">
                  Выберите задачу и максимальный бюджет — покажем только подходящие варианты.
                </p>
              </div>
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => {
                  setScenario('all');
                  setMaxBudgetUsd(2500);
                }}
              >
                Сбросить
              </button>
            </div>

            <div className="picker-controls">
              <div className="category-tabs">
                {SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`tab-btn ${scenario === sc.id ? 'active' : ''}`}
                    onClick={() => setScenario(sc.id)}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              <label className="picker-budget">
                <span>
                  Бюджет до: <strong>{formatPrice(maxBudgetUsd)}</strong>
                </span>
                <input
                  type="range"
                  min="200"
                  max="2500"
                  step="50"
                  value={maxBudgetUsd}
                  onChange={(e) => setMaxBudgetUsd(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        <div className="catalog-toolbar">
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="input search-input"
            placeholder="Поиск по модели или процессору"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {loading && (
          <div className="products-grid">
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        )}

        {!loading && apiError && (
          <div className="state-box error-box">{apiError}</div>
        )}

        {!loading && !apiError && filteredProducts.length === 0 && (
          <div className="state-box">
            <p>По выбранным фильтрам ничего не найдено.</p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setSelectedCategory('Все');
                setSearchQuery('');
                setScenario('all');
                setMaxBudgetUsd(2500);
              }}
            >
              Сбросить все фильтры
            </button>
          </div>
        )}

        {!loading && !apiError && filteredProducts.length > 0 && (
          <div className="products-grid">
            {filteredProducts.map(({ item, reason }) => (
              <ProductCard
                key={item.id}
                product={item}
                matchReason={reason}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
