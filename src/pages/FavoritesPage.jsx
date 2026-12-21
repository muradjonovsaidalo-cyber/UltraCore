import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

function FavoritesPage() {
  const navigate = useNavigate();
  const { products, favorites, toggleFavorite, addToCart, formatPrice } =
    useStore();

  const favoriteItems = products.filter((item) => favorites.includes(item.id));

  const moveAllToCart = () => {
    favoriteItems.forEach((item) => {
      addToCart(item, item.colors[0]?.name);
    });
    navigate('/cart');
  };

  return (
    <div className="container page-wrap">
      <div className="page-header">
        <div>
          <h1 className="page-title">Избранное</h1>
          <p className="muted-text">
            Сохранённые устройства для сравнения и покупки.
          </p>
        </div>

        {favoriteItems.length > 0 && (
          <button type="button" className="btn-solid" onClick={moveAllToCart}>
            Добавить всё в корзину
          </button>
        )}
      </div>

      {favoriteItems.length === 0 ? (
        <div className="state-box">
          <p>В избранном пока нет устройств.</p>
          <Link to="/" className="btn-outline">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="list-stack">
          {favoriteItems.map((item) => (
            <div key={item.id} className="list-row">
              <Link to={`/product/${item.id}`} className="list-thumb">
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="list-info">
                <span className="product-category">{item.category}</span>
                <Link to={`/product/${item.id}`} className="list-title">
                  {item.name}
                </Link>
                <span className="muted-text">{item.specs.cpu}</span>
              </div>

              <strong className="list-price">
                {formatPrice(item.priceUsd)}
              </strong>

              <div className="list-actions">
                <button
                  type="button"
                  className="btn-solid btn-sm"
                  onClick={() => addToCart(item, item.colors[0]?.name)}
                >
                  В корзину
                </button>
                <button
                  type="button"
                  className="btn-danger-outline btn-sm"
                  onClick={() => toggleFavorite(item.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
