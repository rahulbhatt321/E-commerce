
import React, { useState } from "react";
import { AlertContext } from "../Contexts";

export const AlertProvider = ({ children }) => {

  const [alert, setAlert] = useState(null);

  // Remove alert message
  const removeAlert = () => {
    setAlert(null);
  };

  return (
    <AlertContext.Provider
      value={{
        alert,
        setAlert,
        removeAlert,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};
