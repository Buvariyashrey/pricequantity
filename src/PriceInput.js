import React from "react";

const PriceInput=({price,setPrice})=>{
    return(
        <div>
            <label>Price:</label>
            <input 
            type="number"
            value={price}
            onChange={(e)=>setPrice(Number(e.target.value))}
            />
        </div>
    )
}
export default PriceInput;