import React, { useContext } from 'react';
import { OriginContext } from '../../Asset';
const BlackD = () => {
    const UseValue=useContext(OriginContext)
    return (
        <div>
            <h2>Black diamond</h2>
            <p>{UseValue}</p>
        </div>
    );
};

export default BlackD;