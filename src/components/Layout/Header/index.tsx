
import React from 'react';

import './style.css';
import LogoImg from './img/41932.jpg'; 
const Header = () => {
  return (
    <header className="header">
      <img src={LogoImg} alt="logo do meu site" className="Logo-img" />
      <div className="titulo">Painel Chopits</div>
      <nav>
        <button className="logout">Logout</button>
      </nav>
    </header>
  );
};

export default Header;

