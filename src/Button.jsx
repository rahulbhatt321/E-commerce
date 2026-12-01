
import React from "react";

export const Button = ({ children, className = "", ...props }) => {
  return (
    <button
      {...props}
      className={`bg-orange-600 text-white rounded-md py-4 w-56 text-xl font-semibold hover:bg-orange-700 transition duration-200 ${className}`}
    >
      {children}
    </button>
  );
};
