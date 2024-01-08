import axios from 'axios';
import React, { useEffect, useState }  from 'react'
import { UserContext } from '../Contexts'

export const UserProvider = ({children}) => {

    const [user, setUser] = useState();
    const [LoadingUser, setLoadingUser] = useState(true); 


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
        }).catch(() =>{
          localStorage.removeItem('token');
          setLoadingUser(false);
        });
    } else {
      setLoadingUser(false);
    }
  }, []);

  if (LoadingUser) {
    return (<div>loading...</div>)
  }

  return (
    <>
      

      <UserContext.Provider value={{user, setUser}}>{children}</UserContext.Provider>
    </>
  )
}
