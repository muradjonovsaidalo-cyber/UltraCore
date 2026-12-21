import React from 'react';
import { Link } from 'react-router-dom';
import { useStore, resolveProductBenchmark } from '../context/StoreContext';

function ComparePage() {
  const {
    products,
    compareIds,
    toggleCompare,
    clearCompare,
    addToCart,
    formatPrice,
  } = useStore();

  const items = products
    .filter((p) => compareIds.includes(p.id))
    .map((product) => {
      const bench = resolveProductBenchmark(product);
      const pricePer1000Usd =
        bench.multiCore > 0 ? product.priceUsd / (bench.multiCore / 1000) : 0;
      return { product, bench, pricePer1000Usd };
    });

  const maxMulti = Math.max(1, ...items.map((x) => x.bench.multiCore));
  const bestPower =
    items.length >= 2
      ? [...items].sort((a, b) => b.bench.multiCore - a.bench.multiCore)[0]
      : null;
  const bestValue =
    items.length >= 2
      ? [...items].sort((a, b) => a.pricePer1000Usd - b.pricePer1000Usd)[0]
      : null;

  return (
    <div className="container page-wrap">
      <div className="page-header">
        <div>
          <h1 className="page-title">Сравнение устройств</h1>
          <p className="muted-text">
            Сравнивайте до 3 моделей рядом по процессору, охлаждению и выгоде цены.
          </p>
        </div>
        {items.length > 0 && (
          <button type="button" className="btn-outline" onClick={clearCompare}>
            Очистить список
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="state-box">
          <p>
            Вы ещё не выбрали устройства для сравнения. Нажмите «Сравнить» на
            любых карточках в каталоге.
          </p>
          <Link to="/" className="btn-solid">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <>
          {bestPower && bestValue && (
            <div className="compare-summary-grid">
              <div className="panel-card">
                <span className="product-category">Лидер по мощности</span>
                <strong>{bestPower.product.name}</strong>
                <span className="muted-text">
                  {bestPower.bench.multiCore.toLocaleString('ru-RU')} pts в
                  Geekbench 6 Multi-Core
                </span>
              </div>
              <div className="panel-card">
                <span className="product-category">Лучшая выгода</span>
                <strong>{bestValue.product.name}</strong>
                <span className="muted-text">
                  {formatPrice(bestValue.pricePer1000Usd)} за каждые 1000 баллов
                  мощности
                </span>
              </div>
            </div>
          )}

          <div className="versus-grid">
            {items.map(({ product, bench, pricePer1000Usd }) => (
              <div key={product.id} className="versus-card">
                <div className="versus-head">
                  <span className="product-category">{product.category}</span>
                  <button
                    type="button"
                    className="btn-danger-outline btn-sm"
                    onClick={() => toggleCompare(product.id)}
                  >
                    Убрать
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  className="versus-image-wrap"
                >
                  <img src={product.image} alt={product.name} />
                </Link>

                <Link to={`/product/${product.id}`} className="list-title">
                  {product.name}
                </Link>
                <div className="versus-price">
                  {formatPrice(product.priceUsd)}
                </div>

                <div className="specs-table">
                  <div className="spec-row">
                    <span>CPU</span>
                    <strong>{product.specs.cpu}</strong>
                  </div>
                  <div className="spec-row">
                    <span>ОЗУ</span>
                    <strong>{product.specs.ram}</strong>
                  </div>
                  <div className="spec-row">
                    <span>Память</span>
                    <strong>{product.specs.storage}</strong>
                  </div>
                  <div className="spec-row">
                    <span>Охлаждение</span>
                    <strong>
                      {product.thermalRating.label} (
                      {product.thermalRating.percent}%)
                    </strong>
                  </div>
                  <div className="spec-row">
                    <span>Цена / 1000 pts</span>
                    <strong>{formatPrice(pricePer1000Usd)}</strong>
                  </div>
                </div>

                <div className="bar-item">
                  <div className="bar-label">
                    <span>Geekbench 6 Multi-Core</span>
                    <strong>{bench.multiCore.toLocaleString('ru-RU')} pts</strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-primary"
                      style={{
                        width: `${(bench.multiCore / maxMulti) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-solid full-width"
                  onClick={() => addToCart(product, product.colors[0]?.name)}
                >
                  В корзину
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ComparePage;
