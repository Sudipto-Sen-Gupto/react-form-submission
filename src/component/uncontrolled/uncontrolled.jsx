import React, { useRef } from 'react';

const Uncontrolled = () => {
    const emailref=useRef("");
    const passref=useRef("");
        const handleSubmit=(e)=>{
           e.preventDefault();
            console.log(emailref);
            const email=emailref.current.value;
            const pass=passref.current.value;
            console.log(email,pass);
        }
    return (
        <div>
            <fieldset onSubmit={handleSubmit}>
                <legend>Undercontroll</legend>
                <form action="">
                    <label htmlFor="">Email</label>
                    <input ref={emailref} type="email" name='email' /><br />
                    <label htmlFor="">Password</label>
                    <input ref={passref} type="password" name='pass' /><br />
                    <input type="submit" value='submit' />
                </form>
            </fieldset>
        </div>
    );
};

export default Uncontrolled;