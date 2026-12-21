import React from 'react';
import DevicePreview from './DevicePreview';

function ElementCard({
  device,
  isFavorite,
  onToggleFavorite,
  onOpenModal,
}) {
  const cpuPercent = Math.min(Math.max((device.cpuScore / 10) * 100, 0), 100);
  const defaultColor = device.colors[0]?.hex || '#1e2433';

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(device.id);
  };

  return (
    <article
      className="card card-clickable"
      onClick={() => onOpenModal(device)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(device);
        }
      }}
    >
      <div className="card-media">
        <span className="card-category">{device.category}</span>
        <button
          type="button"
          className={`card-fav-btn ${isFavorite ? 'is-active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label="Добавить в избранное"
        >
          {isFavorite ? '♥' : '♡'}
        </button>
        <DevicePreview type={device.deviceType} colorHex={defaultColor} />
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{device.name}</h3>
          <span className="card-price">
            {device.price.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        <div className="card-colors-preview">
          {device.colors.map((color) => (
            <span
              key={color.name}
              className="color-dot"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <p className="card-description">{device.description}</p>

        <div className="specs-box">
          <h4 className="specs-heading">Что внутри</h4>
          <ul className="specs-list">
            <li>
              <span className="spec-label">Процессор:</span>
              <span className="spec-value">{device.specs.cpu}</span>
            </li>
            <li>
              <span className="spec-label">ОЗУ:</span>
              <span className="spec-value">{device.specs.ram}</span>
            </li>
            <li>
              <span className="spec-label">Накопитель:</span>
              <span className="spec-value">{device.specs.storage}</span>
            </li>
          </ul>
        </div>

        <div className="metrics">
          <div className="metric-block">
            <div className="metric-header">
              <span>Мощность процессора</span>
              <strong className="metric-score">{device.cpuScore} / 10</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill progress-cpu"
                style={{ width: `${cpuPercent}%` }}
              />
            </div>
          </div>

          <div className="metric-block">
            <div className="metric-header">
              <span>Теплоотвод корпуса</span>
              <span
                className={`thermal-badge thermal-${device.thermalRating.level}`}
              >
                {device.thermalRating.label}
              </span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill thermal-bar-${device.thermalRating.level}`}
                style={{ width: `${device.thermalRating.percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="card-open-hint">Нажмите для выбора цвета и заказа →</div>
      </div>
    </article>
  );
}

export default ElementCard;
