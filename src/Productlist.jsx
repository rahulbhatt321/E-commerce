import React from 'react'
import Product  from './Product';


const Productlist = ({data}) => {
  
 return (
  <>
    <div className='md:grid grid-cols-3 gap-2 space-y-2 md:space-y-0 '>
      {data && data.map(function(item) {
       return <Product key={item.id} {...item}/> 
      }
      
      )
    }
    </div>
    
    </>
  );

  }
  export default Productlist;