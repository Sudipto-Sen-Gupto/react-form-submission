import React from 'react';
import WhiteG from './white/WhiteG';
import GoldenG from './golden/GoldenG';
const Gold = ({price}) => {
    return (
        <div>
           <h2>Gold</h2>
           <div>
            <WhiteG></WhiteG>
            <GoldenG price={price}></GoldenG>
           </div>
        </div>
    );
};

export default Gold;