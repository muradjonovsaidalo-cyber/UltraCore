import React from 'react';

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-content">
        <span className="hero-badge">Каталог проверенной техники</span>
        <h1 className="hero-title">
          Мощность без компромиссов. <br />
          <span className="hero-title-accent">Выбирай железо с умом.</span>
        </h1>
        <p className="hero-description">
          UltraCore — честный каталог смартфонов, ноутбуков, планшетов и
          настольных ПК. Нажми на любую модель, чтобы выбрать цвет, сравнить
          процессор со своим и оформить заказ за минуту.
        </p>
        <a href="#catalog" className="hero-button">
          Перейти к каталогу
        </a>
      </div>
    </section>
  );
}

export default Hero;
