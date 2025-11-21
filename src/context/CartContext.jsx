import {createContext, useContext, useState } from "react";
import { toast } from "react-toastify";


const CartContext = createContext();

export const CartProvider = ({children}) => {

    const[cartItems,setCartItems] = useState([]);

    const addToCart = (product) =>{

      const exits = cartItems.find((item)=>item.id === product.id)

      if (exits) {
        toast.info("Item is already in your bag")
      }else{
      setCartItems((prev)=>[...prev,product])
      toast.success("Item added successfully in your bag")
    }
  }
    const cartCount = cartItems.length

  return (
    <CartContext.Provider value={{addToCart, cartCount,cartItems,setCartItems}}>
      {children}
    </CartContext.Provider>
  )
}


export const useCart = () => useContext(CartContext);

