import React from "react";

function Button({ children, variant = "primary", type = "button", onClick }) {


  return (
    <button
      type={type}
      onClick={onClick}
      className= "px-4 py-2 transition-colors duration-200 bg-secondary text-primary font-bold rounded-full"
    >
      {children}
    </button>
  );
}

export default Button;
