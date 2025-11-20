import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React Logo" className="header__logo-img" />
          <span className="header__title">REACT</span>
        </div>
        <nav className="header__nav">
          <ul className="header__menu">
            <li className="header__menu-item">Главная</li>
            <li className="header__menu-item">Каталог</li>
            <li className="header__menu-item">О нас</li>
            <li className="header__menu-item">Контакты</li>
            <li className="header__menu-item">Профиль</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
