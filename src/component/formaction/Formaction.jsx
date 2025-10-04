import React from 'react';

const Formaction = () => {
    const action=(e)=>{
        e.preventDefault;
        console.log(e.get('num'));
        console.log(e.get('password'));
    }
    return (
        <div>
              <fieldset >
                <legend>Form Action</legend>
                <form action={action}>
                    <label htmlFor="">Number:</label><input type="number" name='num' required/><br />
                    <label htmlFor="">Password:</label>
                    <input type="password" name='password' required/>
                    <br />
                    <input type="submit" value="submit" />
                </form>
                </fieldset>     
        </div>
    );
};

export default Formaction;       