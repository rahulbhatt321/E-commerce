
import { useContext } from "react";
import {
  UserContext,
  AlertContext,
  CartContext
} from "./Contexts";

const withProvider = (Context) => (IncomingComponent) => {
  return function WrappedComponent(props) {
    const contextData = useContext(Context);

    return (
      <IncomingComponent
        {...props}
        {...(contextData || {})}
      />
    );
  };
};

export default withProvider;

export const withUser = withProvider(UserContext);
export const withAlert = withProvider(AlertContext);
export const withCart = withProvider(CartContext);
