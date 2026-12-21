import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

function Navbar() {
  const {
    favorites,
    compareIds,
    totalCartCount,
    currency,
    setCurrency,
    ratesStatus,
    theme,
    toggleTheme,
  } = useStore();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          UltraCore
        </Link>

        <nav className="nav-links" aria-label="Основная навигация">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Каталог
          </NavLink>
          <NavLink
            to="/compare"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Сравнение ({compareIds.length})
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Избранное ({favorites.length})
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Корзина ({totalCartCount})
          </NavLink>
          <NavLink
            to="/manage"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Управление
          </NavLink>
        </nav>

        <div className="nav-right">
          <select
            className="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Выбор валюты"
            title={
              ratesStatus === 'ready'
                ? 'Актуальный курс загружен из API'
                : 'Используется резервный курс'
            }
          >
            <option value="USD">USD ($)</option>
            <option value="UZS">UZS (сум)</option>
            <option value="RUB">RUB (₽)</option>
            <option value="EUR">EUR (€)</option>
          </select>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Переключить тему сайта"
          >
            {theme === 'dark' ? 'Светлая' : 'Тёмная'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
