import React, { useState } from 'react';

const Ownhook = (defaultvalue) => {

    const [total,setTotal]=useState(defaultvalue);

    const handleChange=e=>{
        setTotal(e.target.value)
    }
   return [total,handleChange]
};

export default Ownhook;