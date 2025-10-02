import { Header } from '../../components/Header'

import './HomePage.css'
import { useEffect, useState } from 'react'
import { ProductsGrid } from './ProductsGrid'
import axios from 'axios'

export function HomePage({cart}) {
    const [products, setProducts] = useState([]);
    

    useEffect(() => {
        axios.get('/api/products/')
        .then((response) => {
            setProducts(response.data)
        });


    }, []);
    


    return (
        <>
            <Header cart = {cart} />

            <title>Ecommerce Project</title>


            <div className="home-page">
                <ProductsGrid products={products} />
            </div>
        </>
    );
}