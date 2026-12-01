
import React from "react";
import { Route, Routes } from "react-router-dom";

import Nav from "./Nav";
import Footer from "./Footer";
import Productdetails from "./Productdetails";
import Productlistpage from "./Productlistpage";
import SignupPage from "./SignupPage";
import Login from "./Login";
import Forgetpassword from "./Forgetpassword";
import CartPage from "./CartPage";
import Dashboard from "./Dashboard";
import AuthRoute from "./AuthRoute";
import UserRoute from "./UserRoute";
import Alert from "./Alert";

import { UserProvider } from "./Providers/UserProvider";
import CartProvider from "./Providers/CartProvider";
import { AlertProvider } from "./Providers/AlertProvider";

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <AlertProvider>
          <Alert />

          <div className="bg-white-300">
            <Nav />

            <Routes>
              <Route index element={<Productlistpage />} />

              <Route
                path="/products/:id"
                element={<Productdetails />}
              />

              <Route path="/signup" element={<SignupPage />} />

              <Route
                path="/login"
                element={
                  <AuthRoute>
                    <Login />
                  </AuthRoute>
                }
              />

              <Route path="/forget" element={<Forgetpassword />} />

              <Route path="/cart" element={<CartPage />} />

              <Route
                path="/dashboard"
                element={
                  <UserRoute>
                    <Dashboard />
                  </UserRoute>
                }
              />
            </Routes>
          </div>

          <Footer />
        </AlertProvider>
      </CartProvider>
    </UserProvider>
  );
}

export default App;
