import React from "react";
import { Link } from "react-router-dom";
import "../../styles/sidebar.css"; // Assure-toi que le chemin est correct

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar-container">
      <h2 className="sidebar-title">Menu</h2>
      <ul className="sidebar-menu">
        <li>
          <Link to="/" className="sidebar-link">🏠 Accueil</Link>
        </li>
        <li>
          <Link to="/dashboard" className="sidebar-link">📊 Tableau de bord</Link>
        </li>
        <li>
          <Link to="/profil" className="sidebar-link">👤 Profil</Link>
        </li>
        <li>
          <Link to="/parametres" className="sidebar-link">⚙️ Paramètres</Link>
        </li>
        <li>
          <Link to="/aide" className="sidebar-link">❓ Aide</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
