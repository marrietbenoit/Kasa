import { NavLink } from 'react-router-dom'

import logo from '../assets/logo.svg'

import '../styles/Header.css';

function Header() {
    return (
      <header>
        {/* Reserve space for the logo to prevent layout shifts */}
<img
  src={logo}
  alt="Logo Kasa"
  width="211"
  height="68"
/>
  
        <nav>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/about">À propos</NavLink>
        </nav>
      </header>
    );
  }
  
  export default Header