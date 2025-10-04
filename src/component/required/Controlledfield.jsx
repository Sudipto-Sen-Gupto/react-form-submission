import React, { useState } from 'react';

const Controlledfield = () => {
    const controlsubmit=(e)=>{
           e.preventDefault();
           if(pass.length<=6){
            setError("minimum 6 character need");
           }
           else{
            setError('')
           }
        //    console.log('vala na vala na');
    }
     const [error,setError]=useState('')

    const [pass,setPass]=useState('nani')
    const handleChange=(e)=>
    {
        console.log(e.target.value);
        setPass(e.target.value);
         
    //     if(pass.length<=6){
    //         setError("sorry your password is not equal or upto six.")
    //     }
    //    else{
    //     setError('')
    //    }
        
    }
    return (
        <div>
            <fieldset>
                <legend>Control field</legend>
                <form action="" onSubmit={controlsubmit}>
                    <label htmlFor="">Email:</label>
                    <input type="email" name='email'   required/><br />
                    <label htmlFor="">Password:</label>
                    <input type="password" name='password' defaultValue={pass} onChange={handleChange} required/><br />
                    <input type="submit" value="Submit" />
                </form>
            </fieldset>
            <p style={{color:'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default Controlledfield;