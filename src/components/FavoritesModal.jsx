import React from 'react';
import DevicePreview from './DevicePreview';

function FavoritesModal({
  favoriteDevices,
  onSelectDevice,
  onRemoveFavorite,
  onAddAllToCart,
  onClose,
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window modal-list"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Избранное"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Закрыть избранное"
        >
          ✕
        </button>

        <h2 className="modal-title">Избранное ({favoriteDevices.length})</h2>

        {favoriteDevices.length === 0 ? (
          <div className="modal-empty">
            <p>Список избранного пока пуст.</p>
          </div>
        ) : (
          <>
            <div className="modal-items-list">
              {favoriteDevices.map((device) => (
                <div
                  key={device.id}
                  className="modal-item-row modal-item-clickable"
                  onClick={() => onSelectDevice(device)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDevice(device);
                    }
                  }}
                >
                  <div className="modal-item-thumb">
                    <DevicePreview
                      type={device.deviceType}
                      colorHex={device.colors[0]?.hex}
                    />
                  </div>

                  <div className="modal-item-info">
                    <span className="modal-item-cat">{device.category}</span>
                    <strong className="modal-item-name">{device.name}</strong>
                    <span className="modal-item-price">
                      {device.price.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn-remove-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFavorite(device.id);
                    }}
                    title="Убрать из избранного"
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>

            <div className="modal-list-footer">
              <button
                type="button"
                className="btn-primary modal-full-btn"
                onClick={onAddAllToCart}
              >
                В корзину
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default FavoritesModal;
