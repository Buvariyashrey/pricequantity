
import './App.css';
import React, { useState } from 'react';
import PriceInput from './PriceInput';
import QuantityInput from './QuantityInput';
import TotalDisplay from './TotalDisplay';

function App() {
        const[price,setPrice]=useState(false);
      const[ quantity,setQuantity]=useState(false);
      const total=price * quantity;
  return (
    <div className="App">
<div className='main'>
        <h2 className='price'>Price*QuantityCalculator</h2>
        <PriceInput price={price}  setPrice={setPrice}/><br/><br/>
        <QuantityInput quantity={quantity} setQuantity={setQuantity}/><br/><br/>
          <TotalDisplay total={total}/><br/><br/>
          </div>
    </div>
  );
}

export default App;
