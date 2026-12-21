import React from 'react';
import { Link } from 'react-router-dom';
import { useStore, resolveProductBenchmark } from '../context/StoreContext';

function ProductCard({ product, matchReason = '' }) {
  const {
    formatPrice,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    addToCart,
  } = useStore();

  const isFav = favorites.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const benchmark = resolveProductBenchmark(product);
  const cpuPercent = Math.min(100, Math.max(10, product.cpuScore * 10));

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <span className="card-corner-badge">{product.category}</span>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </Link>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-brand">{product.brand}</span>
          <span
            className={`thermal-pill thermal-${product.thermalRating.level}`}
          >
            Охлаждение: {product.thermalRating.label}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>

        {matchReason && <p className="match-reason">{matchReason}</p>}

        <p className="product-specs-line">
          {product.specs.cpu} · {product.specs.ram} · {product.specs.storage}
        </p>

        <div className="card-cpu-meter">
          <div className="card-cpu-label">
            <span>Geekbench 6 Multi-Core</span>
            <strong>{benchmark.multiCore.toLocaleString('ru-RU')} pts</strong>
          </div>
          <div className="bar-track bar-track-sm">
            <div
              className="bar-fill bar-accent"
              style={{ width: `${cpuPercent}%` }}
            />
          </div>
        </div>

        <div className="product-card-footer">
          <strong className="product-price">
            {formatPrice(product.priceUsd)}
          </strong>

          <div className="product-card-actions">
            <button
              type="button"
              className={`btn-ghost btn-sm ${isCompared ? 'active' : ''}`}
              onClick={() => toggleCompare(product.id)}
              title="Добавить к сравнению"
            >
              {isCompared ? 'В сравнении' : 'Сравнить'}
            </button>
            <button
              type="button"
              className={`btn-ghost btn-sm ${isFav ? 'active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              title={isFav ? 'Убрать из избранного' : 'В избранное'}
            >
              {isFav ? '♥' : '♡'}
            </button>
            <button
              type="button"
              className="btn-solid btn-sm"
              onClick={() => addToCart(product, product.colors[0]?.name)}
            >
              В корзину
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
