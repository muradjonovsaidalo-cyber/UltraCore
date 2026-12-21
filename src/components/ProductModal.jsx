import React, { useState, useMemo } from 'react';
import DevicePreview from './DevicePreview';
import { cpuComparisonCatalog } from '../data/devices';

function ProductModal({
  device,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenCheckout,
  onClose,
}) {
  const [selectedColor, setSelectedColor] = useState(device.colors[0]);
  const [showCompare, setShowCompare] = useState(false);
  const [compareMode, setCompareMode] = useState('preset');
  const [customCpuName, setCustomCpuName] = useState('');
  const [customCpuScore, setCustomCpuScore] = useState(7.5);
  const [addedToCart, setAddedToCart] = useState(false);

  const comparableCpus = useMemo(() => {
    return cpuComparisonCatalog
      .filter(
        (cpu) =>
          cpu.architecture === device.specs.architecture &&
          cpu.name !== device.specs.cpu
      )
      .sort(
        (a, b) =>
          Math.abs(a.score - device.cpuScore) -
          Math.abs(b.score - device.cpuScore)
      );
  }, [device]);

  const [selectedCompareId, setSelectedCompareId] = useState(
    comparableCpus[0]?.id || ''
  );

  const activeComparedCpu =
    compareMode === 'custom'
      ? {
          name: customCpuName.trim() || 'Мой процессор',
          architecture: device.specs.architecture,
          cores: 'Пользовательская конфигурация',
          score: Number(customCpuScore),
        }
      : comparableCpus.find((cpu) => cpu.id === selectedCompareId) ||
        comparableCpus[0];

  const diffPercent = activeComparedCpu
    ? Math.round(
        ((device.cpuScore - activeComparedCpu.score) /
          activeComparedCpu.score) *
          100
      )
    : 0;

  const handleAddCart = () => {
    onAddToCart(device, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window modal-product"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={device.name}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          ✕
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-left">
            <div className="product-modal-stage">
              <span className="card-category">{device.category}</span>
              <DevicePreview
                type={device.deviceType}
                colorHex={selectedColor.hex}
                large
              />
              <span className="active-color-label">
                Цвет: <strong>{selectedColor.name}</strong>
              </span>
            </div>

            <div className="color-selector">
              <span className="selector-label">Выбор цвета корпуса:</span>
              <div className="color-options">
                {device.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch-btn ${
                      selectedColor.name === color.name ? 'selected' : ''
                    }`}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                  >
                    <span
                      className="swatch-circle"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="product-modal-right">
            <div className="modal-header-block">
              <h2 className="modal-title">{device.name}</h2>
              <div className="modal-price">
                {device.price.toLocaleString('ru-RU')} ₽
              </div>
            </div>

            <p className="modal-full-description">{device.fullDescription}</p>

            <div className="specs-box">
              <h4 className="specs-heading">Полные характеристики</h4>
              <ul className="specs-list">
                <li>
                  <span className="spec-label">Процессор:</span>
                  <span className="spec-value">
                    {device.specs.cpu} ({device.specs.architecture})
                  </span>
                </li>
                <li>
                  <span className="spec-label">ОЗУ:</span>
                  <span className="spec-value">{device.specs.ram}</span>
                </li>
                <li>
                  <span className="spec-label">Накопитель:</span>
                  <span className="spec-value">{device.specs.storage}</span>
                </li>
                <li>
                  <span className="spec-label">Дополнительно:</span>
                  <span className="spec-value">{device.specs.extra}</span>
                </li>
                <li>
                  <span className="spec-label">Теплоотвод:</span>
                  <span className="spec-value">
                    {device.thermalRating.label} ({device.thermalRating.percent}%)
                  </span>
                </li>
              </ul>
            </div>

            <div className="modal-actions-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onOpenCheckout(device, selectedColor)}
              >
                Оформить заказ
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={handleAddCart}
              >
                {addedToCart ? 'Добавлено ✓' : 'В корзину'}
              </button>

              <button
                type="button"
                className={`btn-icon ${isFavorite ? 'is-active' : ''}`}
                onClick={() => onToggleFavorite(device.id)}
                title="В избранное"
              >
                {isFavorite ? '♥ В избранном' : '♡ В избранное'}
              </button>
            </div>

            <button
              type="button"
              className="btn-compare-toggle"
              onClick={() => setShowCompare((prev) => !prev)}
            >
              {showCompare
                ? 'Скрыть сравнение процессора ▲'
                : 'Сравнить процессор с другим или со своим ▼'}
            </button>

            {showCompare && (
              <div className="compare-panel">
                <div className="compare-tabs">
                  <button
                    type="button"
                    className={`compare-tab ${
                      compareMode === 'preset' ? 'active' : ''
                    }`}
                    onClick={() => setCompareMode('preset')}
                  >
                    Близкие по архитектуре ({device.specs.architecture})
                  </button>
                  <button
                    type="button"
                    className={`compare-tab ${
                      compareMode === 'custom' ? 'active' : ''
                    }`}
                    onClick={() => setCompareMode('custom')}
                  >
                    Ввести свой процессор
                  </button>
                </div>

                {compareMode === 'preset' ? (
                  <select
                    className="compare-select"
                    value={selectedCompareId}
                    onChange={(e) => setSelectedCompareId(e.target.value)}
                  >
                    {comparableCpus.map((cpu) => (
                      <option key={cpu.id} value={cpu.id}>
                        {cpu.name} — {cpu.score} / 10 ({cpu.cores})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="custom-cpu-inputs">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Название вашего CPU (например, Core i5-12400)"
                      value={customCpuName}
                      onChange={(e) => setCustomCpuName(e.target.value)}
                    />
                    <label className="custom-score-label">
                      Оценка мощности вашего CPU:{' '}
                      <strong>{customCpuScore} / 10</strong>
                      <input
                        type="range"
                        min="2"
                        max="10"
                        step="0.1"
                        value={customCpuScore}
                        onChange={(e) => setCustomCpuScore(e.target.value)}
                      />
                    </label>
                  </div>
                )}

                {activeComparedCpu && (
                  <div className="compare-bars">
                    <div className="metric-block">
                      <div className="metric-header">
                        <span>{device.specs.cpu} (этот товар)</span>
                        <strong>{device.cpuScore} / 10</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill progress-cpu"
                          style={{ width: `${(device.cpuScore / 10) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="metric-block">
                      <div className="metric-header">
                        <span>{activeComparedCpu.name}</span>
                        <strong>{activeComparedCpu.score} / 10</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill progress-compare"
                          style={{
                            width: `${(activeComparedCpu.score / 10) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <p className="compare-verdict">
                      {diffPercent > 0
                        ? `Процессор в ${device.name} мощнее на ${diffPercent}%.`
                        : diffPercent < 0
                        ? `Процессор в ${device.name} уступает на ${Math.abs(
                            diffPercent
                          )}%.`
                        : 'Оба процессора показывают одинаковую мощность.'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
