import React from 'react'
import Products from '../data/Products'
import { useParams } from 'react-router-dom'
import { FaShoppingBag } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";

import "./ProductDetail.css";
import { useCart } from '../context/CartContext';


const ProductDetail = () => {

    const {category,id } = useParams();
    const categoryProducts = Products[category] || []

    const product = categoryProducts.find((item)=>String(item.id)=== id)

    const { addToCart } = useCart();

    
  return (
    <div className="product-container">
        <img src={product.img} height={500} alt=" "/>
        <div className="product-detail">
        <h2>{product.decsription}</h2>
        <h3><FaRupeeSign />{product.price}/-</h3>
        <button className='btn' onClick={()=>addToCart(product)}>            
        <FaShoppingBag />
        Add TO BAG
        </button>
        </div>
    </div>
  )
}

export default ProductDetail

