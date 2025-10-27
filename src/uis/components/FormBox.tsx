import React from "react";
import "../../styles/formulaire.css"; // Assure-toi que ce chemin est correct

interface FormBoxProps {
  isRegisterActive: boolean;
}

const FormBox: React.FC<FormBoxProps> = ({ isRegisterActive }) => {
  return (
    <div className={`form-box ${isRegisterActive ? "register" : ""}`}>
      <form>
        <h1>{isRegisterActive ? "Registration" : "Login"}</h1>
        <p>
          {isRegisterActive
            ? "Fill in the fields to register"
            : "Enter your credentials to log in"}
        </p>

        <div className="input-box">
          <input type="text" placeholder={isRegisterActive ? "Name" : "Username"} required />
          <i className="bx bx-user"></i>
        </div>

        {isRegisterActive && (
          <div className="input-box">
            <input type="email" placeholder="Email" required />
            <i className="bx bx-envelope"></i>
          </div>
        )}

        <div className="input-box">
          <input type="password" placeholder="Password" required />
          <i className="bx bx-lock-alt"></i>
        </div>

         {isRegisterActive && (
          <div className="input-box">
            <input type="password" placeholder="Confirm Password" required />
            <i className="bx bx-lock-alt"></i>
          </div>
        )}

        {isRegisterActive && (
          <div className="input-box">
            <input type="text" placeholder="Address" required />
            <i className="bx bx-home"></i>
          </div>
        )}
        

        {!isRegisterActive && (
        <div className="forgot-link">
          <a href="#">Forgot password ?</a>
        </div>
        )}

        <button type="submit" className="btn">
          {isRegisterActive ? "Register" : "Login"}
        </button>

      </form>
    </div>
  );
};

export default FormBox;