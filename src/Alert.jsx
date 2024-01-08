import React, { useEffect } from 'react';
import { FiAlertTriangle } from "react-icons/fi";
import { TiTickOutline } from "react-icons/ti";
import  AlertContext  from './App';
import withAlert from './withAlert';
import withProvider from './withProvider';



const themeMap={
success:{
  Icon : TiTickOutline,
  color : "bg-green-600",
 },
 error:{
  color:"bg-red-600",
    Icon: FiAlertTriangle,
 },
};
function Alert({ alert , removeAlert}) {

  useEffect(function (){
    if(alert){
    const timeout= setTimeout(removeAlert, 5*1000);
      
    return function(){
      clearTimeout(timeout);
    }
    }
  },
  [alert]
  );

  if(!alert){
    return;
  }

  const {message, type}=alert; 
  const{Icon, color}=themeMap[type];

  

    return (
    <>
      <div id="alert-additional-content-2" className={"p-4 mb-4 text-white border border-red-300 rounded-lg   dark:border-red-800 w-30 max-w-6xl mx-auto " + color} role="alert" >
        <div className="flex items-center">
          <div className='me-3 h-3 w-3'>
            <Icon/>
          </div>
          <div>{type}</div>
          <span className="sr-only">Info</span>
        </div>
        <div className="mt-2 mb-4 text-md">
         {message}
        </div>
        <div className="flex">
          <button type="button" className="text-white bg-transparent border border-red-800 hover:bg-black hover:text-white focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-xs px-3 py-1.5 text-center  dark:border-black  dark:hover:text-white dark:focus:ring-red-800" data-dismiss-target="#alert-additional-content-2" aria-label="Close"
          onClick={removeAlert}>
            Dismiss
          </button>
        </div>
      </div>
    </>
  )
}
export default withAlert(Alert);
