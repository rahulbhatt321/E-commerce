import React from 'react';
import { Button } from './Button';
import withUser from './withUser';

function Dashboard({user, setUser}) {
  function handleLogout(){
    localStorage.removeItem("token");
    setUser(undefined);
  }
  return (
    <>
    <div className='text-3xl text-red-500' >this is Dashboard</div>
    <Button onClick={handleLogout}>Logout</Button>   
    </>
  )
}
export default withUser(Dashboard);
 