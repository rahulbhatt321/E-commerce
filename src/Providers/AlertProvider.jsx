import React, { useState } from 'react'
import { AlertContext } from '../Contexts';

export const AlertProvider = ({children}) => {
    const [alert, setAlert]=useState(); 
    const removeAlert =() => {
        setAlert(undefined);
    
      };

  return (
    <>
    <AlertContext.Provider value={{alert, setAlert, removeAlert}}>{children}</AlertContext.Provider>

    </>
  )
}
