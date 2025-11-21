import React from 'react'
import "./Sidebar.css";
import { useState } from 'react';

const Sidebar = ({onPriceChange}) => {

  const [selectedPrice, setSelectedPrice] = useState([]);

  const PriceChange = (range) => {
     const updated = selectedPrice.includes(range) 
     ? selectedPrice.filter((r)=> r !== range)
     :[...selectedPrice, range]

     setSelectedPrice(updated);
     onPriceChange(updated);
  }
  return (
    <div className="side-bar">
      <h3>Filter By Price</h3>

      <label><input type="checkbox"
      onChange={()=>PriceChange("under500")}
      checked={selectedPrice.includes("under500")}
      />
      Under Rs.500/-
      </label>

      <label><input type="checkbox"
      onChange={()=>PriceChange("501to699")}
      checked={selectedPrice.includes("501to699")}      
      />
      Rs.501/-Rs.699/
      </label>

      <label><input type="checkbox"
      onChange={()=>PriceChange("700to1000")}
      checked={selectedPrice.includes("700to1000")}
      />
      Rs.700/-Rs.1000/
      </label>

      <label><input type="checkbox"
      onChange={()=>PriceChange("above1000")}
      checked={selectedPrice.includes("above1000")}      
      />
      Above Rs.1000/
      -</label>      
    </div>
  )
}

export default Sidebar;
