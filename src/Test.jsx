import React from 'react'
import { dummyProducts } from './Dummy'
import { CartList} from './CartList'

export const Test = () => {
  return (
    <>
    <CartList products={dummyProducts} cart={{1:3, 2:9, 3:5 }} />
    </>
  )
}
