import React, { useState } from 'react';

function CheckoutModal({ items, onOrderSuccess, onClose }) {
  const isSingleItem = items.length === 1;
  const [singleQuantity, setSingleQuantity] = useState(items[0]?.quantity || 1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState('courier');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState(null);

  const totalPrice = isSingleItem
    ? items[0].device.price * singleQuantity
    : items.reduce((sum, item) => sum + item.device.price * item.quantity, 0);

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanCard = cardNumber.replace(/\s/g, '');

    if (!fullName.trim() || !phone.trim()) {
      setError('Заполните имя и телефон для связи.');
      return;
    }
    if (deliveryType === 'courier' && !address.trim()) {
      setError('Укажите адрес доставки.');
      return;
    }
    if (cleanCard.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
      setError('Проверьте корректность данных карты.');
      return;
    }

    setError('');
    setOrderId(`UC-${Math.floor(100000 + Math.random() * 900000)}`);
    if (onOrderSuccess) {
      onOrderSuccess();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window modal-checkout"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Оформление заказа"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          ✕
        </button>

        {orderId ? (
          <div className="order-success">
            <div className="success-icon">✓</div>
            <h2>Заказ {orderId} оформлен!</h2>
            <div className="success-items-list">
              {items.map((item) => (
                <p key={`${item.device.id}-${item.color.name}`}>
                  <strong>{item.device.name}</strong> ({item.color.name}) ×{' '}
                  {isSingleItem ? singleQuantity : item.quantity} шт.
                </p>
              ))}
            </div>
            <p>
              Итого оплачено:{' '}
              <strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong>
            </p>
            <p className="success-note">
              Менеджер свяжется с вами по номеру {phone} для подтверждения.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Вернуться в каталог
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2 className="modal-title">Оформление заказа</h2>

            {isSingleItem ? (
              <div className="checkout-summary">
                <div>
                  <strong>{items[0].device.name}</strong>
                  <div className="checkout-color">
                    Цвет: {items[0].color.name}
                  </div>
                </div>
                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() =>
                      setSingleQuantity((q) => Math.max(1, q - 1))
                    }
                  >
                    −
                  </button>
                  <span>{singleQuantity} шт.</span>
                  <button
                    type="button"
                    onClick={() => setSingleQuantity((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ) : (
              <div className="checkout-multi-summary">
                {items.map((item) => (
                  <div
                    key={`${item.device.id}-${item.color.name}`}
                    className="checkout-multi-row"
                  >
                    <span>
                      {item.device.name} ({item.color.name}) × {item.quantity} шт.
                    </span>
                    <strong>
                      {(item.device.price * item.quantity).toLocaleString(
                        'ru-RU'
                      )}{' '}
                      ₽
                    </strong>
                  </div>
                ))}
              </div>
            )}

            <div className="form-grid">
              <label className="form-field">
                <span>Имя и фамилия</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Алексей Смирнов"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Телефон</span>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>

            <div className="delivery-toggle">
              <button
                type="button"
                className={`compare-tab ${
                  deliveryType === 'courier' ? 'active' : ''
                }`}
                onClick={() => setDeliveryType('courier')}
              >
                Доставка курьером
              </button>
              <button
                type="button"
                className={`compare-tab ${
                  deliveryType === 'pickup' ? 'active' : ''
                }`}
                onClick={() => setDeliveryType('pickup')}
              >
                Самовывоз из пункта UltraCore
              </button>
            </div>

            {deliveryType === 'courier' && (
              <label className="form-field">
                <span>Адрес доставки</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Город, улица, дом, квартира"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>
            )}

            <div className="card-payment-box">
              <span className="selector-label">Данные банковской карты</span>
              <input
                type="text"
                className="form-input"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(formatCardNumber(e.target.value))
                }
              />
              <div className="form-grid">
                <input
                  type="text"
                  className="form-input"
                  placeholder="ММ/ГГ"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                />
                <input
                  type="password"
                  className="form-input"
                  placeholder="CVV"
                  maxLength={3}
                  value={cardCvv}
                  onChange={(e) =>
                    setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))
                  }
                />
              </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="checkout-footer">
              <div className="checkout-total">
                <span>К оплате:</span>
                <strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong>
              </div>
              <button type="submit" className="btn-primary">
                Подтвердить заказ
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default CheckoutModal;
