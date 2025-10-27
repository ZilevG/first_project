import React from "react";

interface InputBoxProps {
  type: string;
  placeholder: string;
  icon: string;
}

const InputBox: React.FC<InputBoxProps> = ({ type, placeholder, icon }) => {
  return (
    <div className="input-box">
      <input type={type} placeholder={placeholder} required />
      <i className={`bx ${icon}`}></i>
    </div>
  );
};

export default InputBox;