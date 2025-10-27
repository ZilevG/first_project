import React from "react";
import "../../styles/formulaire.css"; // adapte le chemin selon ton projet

interface TogglePanelProps {
  isRegisterActive: boolean;
  setIsRegisterActive: (value: boolean) => void;
}

const TogglePanel: React.FC<TogglePanelProps> = ({ setIsRegisterActive }) => {
  return (
    <div className="toggle-box">
      {/* Fond animé via ::before dans le CSS */}

      {/* Panneau gauche */}
      <div className="toggle-panel toggle-left">
        <h1>Hello, Welcome!</h1>
        <p>Don't you have an account?</p>
        <button className="btn" onClick={() => setIsRegisterActive(true)}>
          Register
        </button>
      </div>

      {/* Panneau droit */}
      <div className="toggle-panel toggle-right">
        <h1>Welcome Back!</h1>
        <p>Do you already have an account?</p>
        <button className="btn" onClick={() => setIsRegisterActive(false)}>
         Login
        </button>
      </div>
    </div>
  );
};

export default TogglePanel;