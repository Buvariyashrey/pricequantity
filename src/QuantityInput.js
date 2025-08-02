import React from "react";


const QuantityInput=({quantity,setQuantity})=>{
    return(
        <div> 
            <label>Quantity:</label>
            <input type="number"
            value={quantity}
            onChange={(e)=>setQuantity(Number(e.target.value))}
            />
        </div>  

    );
};
export default QuantityInput;
