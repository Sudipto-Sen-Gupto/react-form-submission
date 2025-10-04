import React from 'react';

const Producttable = ({goods}) => {
   
    return (
        <div>
            <h1>products:{goods.length}</h1>
            <table style={{border:"2px solid black"}}>
                <thead>
                    <tr >
                        <th>no</th>
                        <th>Mobile</th>
                    <th>Price</th>
                    <th>Quantity</th></tr>
                </thead>
                <tbody>
                    
                    {
                        goods.map((sgoods,index)=>
                            
                            <tr key={index}>
                    <td>{index+1}</td>
                    <td>{sgoods.device}</td>
                    <td>{sgoods.price}</td>
                    <td>{sgoods.quantity}</td>
                   </tr>
                        )
                    }
                   
                </tbody>
            </table>
        </div>
    );
};

export default Producttable;