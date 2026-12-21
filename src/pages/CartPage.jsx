import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

function CartPage() {
  const {
    cart,
    orders,
    updateCartQuantity,
    removeCartItem,
    placeOrder,
    formatPrice,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const totalUsd = cart.reduce(
    (sum, item) => sum + item.priceUsd * item.quantity,
    0
  );

  const formatCard = (val) =>
    val
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, '$1 ');

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setError('Заполните имя, телефон и адрес доставки.');
      return;
    }
    if (cardNumber.replace(/\s/g, '').length < 16) {
      setError('Введите корректный номер карты (16 цифр).');
      return;
    }
    setError('');
    const created = placeOrder({ fullName, phone, address });
    setLastOrder(created);
    setFullName('');
    setPhone('');
    setAddress('');
    setCardNumber('');
  };

  return (
    <div className="container page-wrap">
      <div className="page-header">
        <div>
          <h1 className="page-title">Корзина</h1>
          <p className="muted-text">
            Изменяйте количество товаров, оформляйте заказ и просматривайте историю.
          </p>
        </div>
      </div>

      {lastOrder && cart.length === 0 && (
        <div className="state-box order-confirmed-box">
          <h2>Заказ {lastOrder.id} оформлен</h2>
          <p className="muted-text">
            Мы свяжемся с вами по номеру {lastOrder.phone} для подтверждения
            доставки.
          </p>
          <Link to="/" className="btn-solid">
            Вернуться в каталог
          </Link>
        </div>
      )}

      {cart.length === 0 && !lastOrder ? (
        <div className="state-box">
          <p>Ваша корзина пуста.</p>
          <Link to="/" className="btn-outline">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        cart.length > 0 && (
          <div className="cart-layout">
            <div className="list-stack">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.colorName}`}
                  className="list-row"
                >
                  <Link to={`/product/${item.productId}`} className="list-thumb">
                    <img src={item.image} alt={item.name} />
                  </Link>

                  <div className="list-info">
                    <Link
                      to={`/product/${item.productId}`}
                      className="list-title"
                    >
                      {item.name}
                    </Link>
                    <span className="muted-text">Цвет: {item.colorName}</span>
                    <span className="muted-text">
                      {formatPrice(item.priceUsd)} / шт.
                    </span>
                  </div>

                  <div className="qty-control">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          item.productId,
                          item.colorName,
                          item.quantity - 1
                        )
                      }
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          item.productId,
                          item.colorName,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <strong className="list-price">
                    {formatPrice(item.priceUsd * item.quantity)}
                  </strong>

                  <button
                    type="button"
                    className="btn-danger-outline btn-sm"
                    onClick={() =>
                      removeCartItem(item.productId, item.colorName)
                    }
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>

            <form
              className="panel-card checkout-panel"
              onSubmit={handleCheckout}
            >
              <h2>Оформление заказа</h2>
              <div className="summary-row">
                <span>Итого к оплате</span>
                <strong>{formatPrice(totalUsd)}</strong>
              </div>

              <label className="field">
                <span>Имя и фамилия</span>
                <input
                  type="text"
                  className="input"
                  placeholder="Иван Петров"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Телефон</span>
                <input
                  type="tel"
                  className="input"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Адрес доставки</span>
                <input
                  type="text"
                  className="input"
                  placeholder="Город, улица, дом"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Номер карты</span>
                <input
                  type="text"
                  className="input"
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCard(e.target.value))}
                />
              </label>

              {error && <p className="error-text">{error}</p>}

              <button type="submit" className="btn-solid full-width">
                Подтвердить заказ
              </button>
            </form>
          </div>
        )
      )}

      {orders.length > 0 && (
        <section className="orders-history">
          <h2 className="orders-title">История заказов ({orders.length})</h2>
          <div className="list-stack">
            {orders.map((order) => (
              <div key={order.id} className="panel-card order-card">
                <div className="order-card-head">
                  <div>
                    <strong>Заказ {order.id}</strong>
                    <span className="muted-text"> · {order.date}</span>
                  </div>
                  <strong className="list-price">
                    {formatPrice(order.totalUsd)}
                  </strong>
                </div>
                <p className="muted-text">
                  {order.items
                    .map((i) => `${i.name} (${i.colorName}) × ${i.quantity}`)
                    .join(', ')}
                </p>
                <p className="muted-text">
                  Получатель: {order.customer} · {order.phone} · {order.address}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default CartPage;
