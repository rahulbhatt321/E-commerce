import Nav from './Nav';
import Footer from './Footer';
import Productdetails from './Productdetails';
import Productlistpage from './Productlistpage';
import { Route, Routes } from 'react-router-dom';
import React, { useState } from 'react';
import SignupPage from './SignupPage';
import Login from './Login';
import Forgetpassword from './Forgetpassword';
import CartPage from './CartPage';
import Loading from './Loading';
import { Test } from './Test';
import { useEffect } from 'react';
import axios from 'axios';
import Dashboard  from './Dashboard';
import AuthRoute from './AuthRoute';
import UserRoute  from './UserRoute';
import { createContext } from 'react';
import Alert from './Alert';
import { UserProvider } from './Providers/UserProvider';
import { AlertProvider } from './Providers/AlertProvider';


export const UserContext = createContext();
export const AlertContext = createContext();

function App() {
  const path = window.location.pathname;
  const savedDataString = localStorage.getItem("my-cart") || "{}";
  const savedData = JSON.parse(savedDataString);



  const [cart, setCart] = useState(savedData);
  const [user, setUser] = useState();
  const [LoadingUser, setLoadingUser] = useState(true); 
  const [alert, setAlert]=useState({type:"error", 
    message:"this is a test error",
  });  



  const token = localStorage.getItem('token');
  useEffect(() => {
    if (token) {
      axios.get('https://myeasykart.codeyogi.io/me', {
        headers: {
          Authorization: token,
        },
      })
        .then((response) => {
          setUser(response.data);
          setLoadingUser(false);
        });
    } else {
      setLoadingUser(false);
    }
  }, []);

  

  function handleAddToCart(productId, count) {

    const oldCount = cart[productId] || 0;

    const newCart = { ...cart, [productId]: oldCount + count };
    updateCart(newCart);
  }

  function updateCart(newCart) {
    setCart(newCart);
    const cartString = JSON.stringify(newCart);
    localStorage.setItem("my-cart", cartString);
  }



  const totalCount = Object.keys(cart).reduce(function (previous, current) {
    return previous + cart[current];
  }, 0);
  if (LoadingUser) {
    return (<div>loading...</div>)
  }

  return (
    <>
    
      <UserProvider>
        <AlertProvider>
          <Alert/>
        <div className='bg-white-300'>
          <Nav productCount={totalCount} />
          <Routes>
            <Route index element={<Productlistpage />}></Route>
            <Route path='/products/:id' element={<Productdetails onAddToCart={handleAddToCart} />}></Route>
            <Route path='/signup' element={<SignupPage />}></Route>
            <Route path='/login' element={<AuthRoute ><Login /></AuthRoute>} />
            <Route path='/forget' element={<Forgetpassword />}></Route>
            <Route path='/cart' element={<CartPage cart={cart} updateCart={updateCart} />}></Route>
            <Route path='/test' element={<Test />}></Route>
            <Route path='/dashboard' element={<UserRoute ><Dashboard /></UserRoute>} />
            <Route path='/alert' element={<Alert/>}></Route>
          </Routes>
        </div>
        <Footer /> 
        </AlertProvider>
      </UserProvider>

    </>
  );
}

export default App;
