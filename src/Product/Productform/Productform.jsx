import React, { useState } from 'react';
import Myhook from './Hook';


const Productform = ({handleGoods}) => {
     const [error,setError]=useState('')
    const handleSubmit=e=>{
        e.preventDefault();
        // console.log(device,price,quantity);
       
        const objProduct={
        device,price,quantity
    }
    console.log(objProduct.device.length);
     
      if(price<=0){
        setError("No price included")
     }
     else{
        setError('')
     }
     
       if(!error){
         handleGoods(objProduct)
       };

    }

    
const[device,setDevice]=Myhook('')
    const [price,setPrice]=Myhook('')
    const[quantity,setQuantity]=Myhook('')
   
    
    return (
        
        <div>
            <fieldset>
                <legend>Productform</legend>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="">Device_name:</label>
                <input type="text" name='device' onChange={setDevice}  /><br />
                <label htmlFor="">Price:</label><input type="text" name='price' onChange={setPrice} />
                <br />
                <label htmlFor="">Quantity:</label>
                <input type="text" name="quantity" onChange={setQuantity} id="" />
                <br />
                <input type="submit" value="submit"/>
                </form>
            </fieldset>
            <p><small>{error}</small></p>
        </div>
    );
};

export default Productform;