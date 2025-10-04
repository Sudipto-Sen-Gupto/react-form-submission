import React from 'react';
import { useState } from 'react';
import Producttable from '../Producttable/Producttable';
import Productform from '../Productform/Productform';
const Productmanage = () => {
    const [goods,setGoods]=useState([]);
    
    const handleGoods=(newGoods)=>{
        const allGoods=[...goods,newGoods];
        setGoods(allGoods);
    }
    return (
       <div>
         <Producttable goods={goods}></Producttable>
        <Productform handleGoods={handleGoods}></Productform>
       </div>
    );
};

export default Productmanage;