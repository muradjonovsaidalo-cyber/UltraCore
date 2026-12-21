import React from 'react';
import DevicePreview from './DevicePreview';

function CartModal({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onSelectDevice,
  onClose,
}) {
  const totalSum = cartItems.reduce(
    (sum, item) => sum + item.device.price * item.quantity,
    0
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window modal-list"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Закрыть корзину"
        >
          ✕
        </button>

        <h2 className="modal-title">Корзина ({totalCount})</h2>

        {cartItems.length === 0 ? (
          <div className="modal-empty">
            <p>Ваша корзина пуста. Добавьте устройства из каталога.</p>
          </div>
        ) : (
          <>
            <div className="modal-items-list">
              {cartItems.map((item) => {
                const itemKey = `${item.device.id}-${item.color.name}`;
                const lineTotal = item.device.price * item.quantity;

                return (
                  <div key={itemKey} className="modal-item-row">
                    <div
                      className="modal-item-thumb modal-item-clickable"
                      onClick={() => onSelectDevice(item.device)}
                      title="Открыть карточку товара"
                    >
                      <DevicePreview
                        type={item.device.deviceType}
                        colorHex={item.color.hex}
                      />
                    </div>

                    <div className="modal-item-info">
                      <strong
                        className="modal-item-name modal-item-clickable"
                        onClick={() => onSelectDevice(item.device)}
                      >
                        {item.device.name}
                      </strong>
                      <span className="modal-item-sub">
                        Цвет: {item.color.name} ·{' '}
                        {item.device.price.toLocaleString('ru-RU')} ₽ / шт.
                      </span>
                      <span className="modal-item-price">
                        {lineTotal.toLocaleString('ru-RU')} ₽
                      </span>
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              item.device.id,
                              item.color.name,
                              item.quantity - 1
                            )
                          }
                          aria-label="Уменьшить количество"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              item.device.id,
                              item.color.name,
                              item.quantity + 1
                            )
                          }
                          aria-label="Увеличить количество"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn-remove-item"
                        onClick={() =>
                          onRemoveItem(item.device.id, item.color.name)
                        }
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="modal-list-footer">
              <div className="cart-total-row">
                <span>Итого к оплате:</span>
                <strong>{totalSum.toLocaleString('ru-RU')} ₽</strong>
              </div>
              <button
                type="button"
                className="btn-primary modal-full-btn"
                onClick={onCheckout}
              >
                Оформить заказ
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
