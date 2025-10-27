import React from "react";
import "../../styles/header.css"; // à créer pour le style

const Header: React.FC = () => {
  const userName = " YOU "; // tu peux remplacer par ton système d'authentification

  const handleLogout = () => {
    alert("Déconnexion effectuée !");
    // Ici tu peux ajouter la logique pour vider le token ou rediriger vers /log
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <h1 className="app-title">ACADEMIA</h1>
      </div>
      <div className="header-right">
        <span className="user-name">👋 {userName}</span>
        <button className="logout-btn" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </header>
  );
};

export default Header;
