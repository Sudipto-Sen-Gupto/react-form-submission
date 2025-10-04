import React, { useState } from 'react';

const Myhook = ({defaultValue}) => {

    const[product,setProduct]=useState(defaultValue);
    
    const handleProduct=e=>{
        setProduct(e.target.value);
    }
    return([product,handleProduct])
    
};

export default Myhook;