import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const EMPTY_FORM = {
  name: '',
  brand: '',
  category: 'Ноутбуки',
  priceUsd: '',
  cpu: '',
  architecture: 'x86-64',
  ram: '16 ГБ DDR5',
  storage: '512 ГБ NVMe',
  cpuScore: '8.5',
  thermalLabel: 'Хороший',
  image: '',
  description: '',
};

function ManagePage() {
  const {
    products,
    formatPrice,
    createProduct,
    updateProduct,
    deleteProduct,
    resetCatalogFromApi,
  } = useStore();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.priceUsd || !form.cpu.trim()) {
      setError('Заполните название, цену и модель процессора.');
      return;
    }
    setError('');

    if (editingId) {
      updateProduct(editingId, form);
      setEditingId(null);
    } else {
      createProduct(form);
    }
    setForm(EMPTY_FORM);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      brand: item.brand,
      category: item.category,
      priceUsd: String(item.priceUsd),
      cpu: item.specs.cpu,
      architecture: item.specs.architecture,
      ram: item.specs.ram,
      storage: item.specs.storage,
      cpuScore: String(item.cpuScore),
      thermalLabel: item.thermalRating.label,
      image: item.image,
      description: item.description,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  return (
    <div className="container page-wrap">
      <div className="page-header">
        <div>
          <h1 className="page-title">Управление каталогом (CRUD)</h1>
          <p className="muted-text">
            Добавляйте новые устройства, редактируйте цены и характеристики или
            удаляйте позиции. Изменения сохраняются в localStorage.
          </p>
        </div>

        <button
          type="button"
          className="btn-outline"
          onClick={resetCatalogFromApi}
        >
          Обновить из API
        </button>
      </div>

      <div className="manage-layout">
        <form className="panel-card manage-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Редактировать устройство' : 'Новое устройство'}</h2>

          <label className="field">
            <span>Название модели *</span>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Например, ThinkPad X1 Carbon"
              value={form.name}
              onChange={handleChange}
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span>Бренд</span>
              <input
                type="text"
                name="brand"
                className="input"
                placeholder="Lenovo"
                value={form.brand}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Категория</span>
              <select
                name="category"
                className="input"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Смартфоны">Смартфоны</option>
                <option value="Ноутбуки">Ноутбуки</option>
                <option value="Настольные ПК">Настольные ПК</option>
                <option value="Планшеты">Планшеты</option>
              </select>
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Цена (USD) *</span>
              <input
                type="number"
                name="priceUsd"
                className="input"
                min="1"
                placeholder="1299"
                value={form.priceUsd}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Архитектура CPU</span>
              <select
                name="architecture"
                className="input"
                value={form.architecture}
                onChange={handleChange}
              >
                <option value="x86-64">x86-64</option>
                <option value="ARM64">ARM64</option>
              </select>
            </label>
          </div>

          <label className="field">
            <span>Процессор *</span>
            <input
              type="text"
              name="cpu"
              className="input"
              placeholder="Intel Core Ultra 7 155H"
              value={form.cpu}
              onChange={handleChange}
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span>ОЗУ</span>
              <input
                type="text"
                name="ram"
                className="input"
                value={form.ram}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Накопитель</span>
              <input
                type="text"
                name="storage"
                className="input"
                value={form.storage}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Оценка CPU (1–10)</span>
              <input
                type="number"
                name="cpuScore"
                className="input"
                min="1"
                max="10"
                step="0.1"
                value={form.cpuScore}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Теплоотвод</span>
              <select
                name="thermalLabel"
                className="input"
                value={form.thermalLabel}
                onChange={handleChange}
              >
                <option value="Отличный">Отличный</option>
                <option value="Хороший">Хороший</option>
                <option value="Средний">Средний</option>
              </select>
            </label>
          </div>

          <label className="field">
            <span>Ссылка на фото (необязательно)</span>
            <input
              type="url"
              name="image"
              className="input"
              placeholder="https://..."
              value={form.image}
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Описание</span>
            <textarea
              name="description"
              className="input textarea"
              rows="3"
              placeholder="Краткое описание устройства"
              value={form.description}
              onChange={handleChange}
            />
          </label>

          {error && <p className="error-text">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn-solid">
              {editingId ? 'Сохранить изменения' : 'Добавить в каталог'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-outline"
                onClick={cancelEdit}
              >
                Отмена
              </button>
            )}
          </div>
        </form>

        <div className="list-stack">
          {products.map((item) => (
            <div key={item.id} className="list-row">
              <div className="list-thumb">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="list-info">
                <span className="product-category">
                  {item.category} · {item.source === 'custom' ? 'Свой' : 'API'}
                </span>
                <strong className="list-title">{item.name}</strong>
                <span className="muted-text">
                  {item.specs.cpu} · {formatPrice(item.priceUsd)}
                </span>
              </div>

              <div className="list-actions">
                <button
                  type="button"
                  className="btn-outline btn-sm"
                  onClick={() => startEdit(item)}
                >
                  Изменить
                </button>
                <button
                  type="button"
                  className="btn-danger-outline btn-sm"
                  onClick={() => deleteProduct(item.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ManagePage;
