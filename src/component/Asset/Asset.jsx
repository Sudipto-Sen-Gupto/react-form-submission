import React, { createContext } from 'react';
import Gold from './Gold/Gold';
import Diamond from './Diamond/Diamond';
import '../../component/style.css'
export {OriginContext}
 const OriginContext=createContext('')
const Asset = () => {
    const price="expensive";
 const origin="south-africa" 
 
    return (
        
        <section>
            <h1>Asset</h1>
            <div  className='asset' style={{display:"flex"}}>
                <OriginContext.Provider value={origin}><Diamond></Diamond>
            </OriginContext.Provider>
            <Gold price={price}></Gold>
            </div>
            

        </section>
    );
};

export default Asset;