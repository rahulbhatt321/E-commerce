import { useContext } from "react";
import { AlertContext, UserContext} from "./Contexts";

const withProvider = (Provider) =>  (IncomingComponent) =>(props)=> {
     const contextData= useContext(Provider);
     return <IncomingComponent {...props} {...contextData}/>
  };


 

export default withProvider;

export const withAlert =withProvider(AlertContext);
export const withUser =withProvider(UserContext);