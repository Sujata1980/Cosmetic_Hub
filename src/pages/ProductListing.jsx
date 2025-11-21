import React from 'react'
import { useState } from 'react';
import Products from "../data/Products";
import { Link,useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import "./ProductListing.css";

const ProductListing = () => {

    const { category } = useParams();

    // 🧩 Step 1: Get products for selected category
    const categoryProducts = Products[category] || [];

      // 🧩 Step 2: Define price range logic
  const priceRanges = {
    under500: (price) => price < 500,
    "501to699": (price) => price >= 501 && price <= 699,
    "700to1000": (price) => price >= 700 && price <= 1000,
    above1000: (price) => price > 1000,
  };

  // 🧩 Step 3: State to store selected filters
  const [selectedPrices, setSelectedPrices] = useState([]);

  // 🧩 Step 4: Receive updated filters from Sidebar
  // this is bridge between Sidebar.jsx and ProductListing.jsx
  //So handlePriceChange is like a messenger — it allows your Sidebar (child) to talk to your ProductListing (parent).
  const handlePriceChange = (updatedFilters) => {
    setSelectedPrices(updatedFilters);
  };

  // 🧩 Step 5: Apply filtering logic
  const filteredProducts = categoryProducts.filter((product) =>
    selectedPrices.length === 0
      ? true // show all if no filter selected
      : selectedPrices.some((range) => priceRanges[range](product.price))
  );

  // 🧩 Step 6: Render the UI
  return (
    <div className="product-page">
      <Sidebar onPriceChange={handlePriceChange}/>
      <div className="product-grid">

        {
          filteredProducts.length > 0 ?(
         filteredProducts.map((item) => (
        <div key={item.id} className="product-card">
          <Link to={`/${category}/${item.id}`}> 
          <div className="image-container">
            <img src={item.img} alt={item.decsription} />
          </div> 
          </Link>
          {/* <p>{item.decsription}</p> */}
          <h4 className="content">₹{item.price}</h4>
        </div>
        ))
         ) : (
          <p> No Product Found</p>
         )
        
      }


    </div>
    </div>
  )
}

export default ProductListing
