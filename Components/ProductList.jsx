import React, { useEffect, useState } from 'react'
import { getProducts } from '../api/getProducts';

const ProductList = () => {

    const [products , setProducts] = useState([]);

    useEffect (()=> {
        const fetchProducts = async() => {
            const data = await getProducts();
            setProducts(data);
        };
        fetchProducts();
    } ,[]);
  return (
    <div>   
      {products.map((product)=>{
        <div key={product.id}>
            <h2>{product.name}</h2>
            <p>&#8377;{product.price}</p>
        </div>
      })}
    </div>
  )
}

export default ProductList
