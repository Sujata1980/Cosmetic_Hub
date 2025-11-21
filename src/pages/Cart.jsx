import React from 'react'
import "./Cart.css";
import { useCart } from '../context/CartContext'
import { LiaRupeeSignSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { useState } from 'react';
import ConfirmModel from '../components/ConfirmModel';



const Cart = () => {    

    const{cartItems, setCartItems} = useCart();
    const[itemToRemove,setItemToRemove] = useState(null);
    const[orderPlaced,setOrderPlaced] = useState(false);

    const decreasedQuantity = (ID) =>{
        setCartItems((prev)=>(
            prev.map((item)=>(
               item.id === ID && item.count>1 
               ? {...item, count:item.count-1} : item
            ))
        ))

    }

    const increasedQuantity = (ID) => {
    setCartItems((prev)=>(
        prev.map((item)=>(
            item.id === ID ? {...item, count:item.count+1} : item
        ))
    )) 
    }

    const handleRemoveClick = (ID) => {
        setItemToRemove(ID);
    }

    const confirmRemove = () =>{
       const updatedCart = cartItems.filter((item)=> item.id !== itemToRemove)
       setCartItems(updatedCart);
       setItemToRemove(null);
    }

    const cancelRemove = () =>{
        setItemToRemove(null);
    }

    const totalQuantity = cartItems.reduce((totalCount,item)=> totalCount+item.count,0)
    
    const totalPrice = cartItems.reduce((totalPrice,item)=>totalPrice+(item.price*item.count),0);

    const totalDiscount = totalPrice * 0.3

    const finalPrice = totalPrice - totalDiscount

    const handlePlaceOrder = () =>{
        setOrderPlaced(true);
        setCartItems([]); //clear cart after placing order
        setTimeout(()=>setOrderPlaced(false),3000)// hide message after 3s
    }
  return (
    <div className="cart-container">
        <div className="cart-Items-details">
      {
        cartItems.length === 0 ? (
            <h2>Your Cart is Empty</h2>
        ):(
            <>
            {
                cartItems.map((item)=>(
                    <div className="cart-item">
                        <img src={item.img} className="image-cart-container"/>
                        <div className="item-info">
                            <p>{item.decsription}</p>
                            <p><LiaRupeeSignSolid/>
                            {(item.price * item.count).toLocaleString()}/-</p>    
                        </div> 

                        <div className="quantity-controls">
                            <button disabled={item.count <=1}onClick={()=>decreasedQuantity(item.id)}>-</button>
                            <span>{item.count}</span>
                            <button onClick={()=>increasedQuantity(item.id)}>+</button>
                        </div> 
                        <RxCross2 onClick={()=>handleRemoveClick(item.id)}/>
                            

                              
                    </div>

                ))
            }
            {itemToRemove && (
                <ConfirmModel 
                message="Are you sure you want to delete this item"
                onConfirm={confirmRemove}
                onCancel={cancelRemove}
                
                />
            )}
            </>
            
        )
      }
      </div>

      <div className="cart-summary">
        <h3>Price Details</h3>
        <p style={{display:"flex", justifyContent:"space-between"}}>
            <strong>Total Quantity:</strong>
            <span>{totalQuantity}</span>
        </p>
        <p style={{display:"flex", justifyContent:"space-between"}}>
            <strong>Total Price:</strong>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </p>
        <p style={{display:"flex", justifyContent:"space-between"}}>
            <strong>Discount On MRP(30%):</strong>
            <span>₹{totalDiscount.toLocaleString()}</span>
        </p>
        <p style={{display:"flex", justifyContent:"space-between"}}>
            <strong>Final Price:</strong>
            <span>₹{finalPrice.toLocaleString()}</span>
        </p>
        <button className="place-order-btn" disabled={cartItems.length === 0} 
        onClick={handlePlaceOrder}>
            PLACE ORDER
        </button>
        {
            
            orderPlaced && (
                <div className="order-overlay">
                <p className="order-success">
                 🎉 Your Order has been successfully placed.
                </p>
                </div>
            )
        }
      </div>

    </div>
  )
}

export default Cart
