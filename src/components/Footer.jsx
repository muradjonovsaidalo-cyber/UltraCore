import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

function Footer() {
  const { rates, ratesStatus } = useStore();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="brand">
            UltraCore
          </Link>
          <p className="footer-note">
            Каталог техники с живыми данными из API DummyJSON и ExchangeRate-API.
          </p>
        </div>

        <div className="footer-meta">
          <span className="api-status-pill">
            <span
              className={`status-dot status-${
                ratesStatus === 'ready'
                  ? 'ok'
                  : ratesStatus === 'loading'
                  ? 'wait'
                  : 'err'
              }`}
            />
            {ratesStatus === 'ready'
              ? `API онлайн${rates.updatedAt ? ` · ${rates.updatedAt.slice(0, 16)}` : ''}`
              : ratesStatus === 'loading'
              ? 'Обновление API...'
              : 'Резервный курс'}
          </span>
          <span>hello@ultracore.tech</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
