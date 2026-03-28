import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { getProducts } from '../api';
import { useCart} from '../Ui/CartContext';
import { ChevronLeft, ShoppingCart } from 'lucide-react';
import ProductCard from '../Components/ProductCard';
const ProductDetailPage = () => {
    const { id } = useParams();
    const [products , setProducts] = useState([]);
    const product = products.find(p=>p._id === id);
    const { addToCart } = useCart();

    const [selectedSize , setSelectedSize] = useState(product?.sizes[0]|| '');
    const [quantity , setQuantity] = useState(1);

    

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getProducts();
            setProducts(data);
        }
        fetchProducts();
    } , []);

    if(!product) {
        return (
            <div className='py-24 text-center'>
                <h1 className='text-3xl text-[#7A2E2E]' style={{fontFamily:"Playfair , inter"}}>
                Product not found
                </h1>
                <Link
                    to='/shop'
                    className='text-[#5C6B3C] mt-4 inline-block hover:underline'>
                    Return to shop 
                </Link>
            </div>
        );
    }


    if (products.length === 0) {
    return <div>Loading...</div>;
    }

    const relatedProducts = products.filter(p=> p.category === product.category && p._id !== product._id).slice(0, 4);

    const handleAddToCart = () =>{
        for(let i=0;i<quantity;i++){
            addToCart({
                id: `${product._id}-${selectedSize}`,
                name: product.name,
                price: product.price,
                size: selectedSize,
                image: product.image,
                category: product.category,
            })
        }
    }


  return (
    <div className='py-8 md:py-12'>
      <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
        <Link
            to='/shop'
            className='flex items-center gap-2 text-[#5C6B3C] mb-6 md:mb-8 hover:underline text-sm md:text-base'>
            <ChevronLeft className='w-4 h-4'/>
            Back to shop
        </Link>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-24'>

        {/* Product Image */}
            <div className='rounded-lg shadow-lg overflow-hidden'> 
                <img 
                    src={product.image}
                    alt={product.name}
                    className='w-full aspect-square object-cover'
                />
            </div>
        
        {/* Product Info */}
            <div>
                <div className='mb-3 md:mb-4'>
                    <span className='text-xs md:text-sm text-[#5C6B3C] bg-[#5C6B3C]/10 px-3 py-1 rounded-full'>
                    {product.category}</span>
                </div>

                <h1 className='text-2xl md:text-3xl lg:text-4xl text-[#7A2E2E] mb-3 md:mb-4' style={{fontFamily:"Playfair , inter"}}>
                {product.name}
                </h1>

                <p className='text-2xl md:text-3xl text-[#2B2B2B] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                {product.price}
                </p>

                <p className='text-sm md:text-base text-[#2B2B2B] leading-relaxed mb-6 md:mb-8'>
                {product.description}
                </p>

                {/* Size Selection */}
                <div className='mb-4 md:mb-6'>
                    <label className='block text-sm md:text-base text-[#2B2B2B] mb-3'>
                        Selected Size
                    </label>
                    <div className='flex flex-wrap gap-2 md:gap-3'>
                        {product.sizes.map((size)=>(
                            <button
                                key={size}
                                onClick={()=> setSelectedSize(size)}
                                className={`px-4 md:px-6 py-2 md:py-3 rounded-lg border-2 transition-colors text-sm md:text-base ${
                                selectedSize === size
                                ? 'border-[#7A2E2E] bg-[#7A2E2E] text-[#F6F1E8]':
                                'border-[#2B2B2B]/20 text-[#2B2B2B] hover:border-[#7A2E2E]'}`}>
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quantity Selection */}
                <div className='mb-6 md:mb-8'>
                    <label className='block text-sm md:text-base text-[#2B2B2B] mb-3'>
                        Quantity
                    </label>
                    <div className='flex items-center gap-3'>
                        <button
                            onClick={() => setQuantity(Math.max(1 ,quantity-1))}
                            className='w-10 h-10 rounded-lg border-[#2B2B2B]/20 hover:border-[#7A2E2E] transition-colors text-sm md:text-base'>
                            -
                        </button>
                        <span className='text-lg text-[#2B2B2B] text-center w-12'>
                            {quantity}
                        </span>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className='w-10 h-10 rounded-lg border-[#2B2B2B]20 hover:border-[#7A2E2E] transition-colors text-sm md:text-base'>
                            +
                        </button>
                    </div>
                </div>

                {/* Add to cart button */}
                <button 
                    onClick={handleAddToCart}
                    className='w-full bg-[#7A2E2E] text-[#F6F1E8] px-8 py-4 rounded-lg hover:bg-[#5C2121] transition-colors flex items-center justify-center gap-4'>
                    <ShoppingCart className='w-5 h-5'/>
                    Add to Cart
                </button>

                {/* Product Details */}
                <div className='mt-12 pt-8 border-t border-[#2B2B2B]/10'>
                    <h3 className='text-xl text-[#2B2B2B] mb-4' style={{fontFamily:"Playfair , inter"}}>
                        Traditional Process
                    </h3>
                    <p className='text-[#2B2B2B] leading-relaxed'>
                        {product.process}
                    </p>
                </div>
            </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
            <section>
                <h2 className='text-2xl md:text-3xl text-[#7A2E2E] mb-6 md:mb-8' style={{fontFamily:"Playfair , inter"}}>
                    Related Products
                </h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
                    {relatedProducts.map((product)=>(
                        <ProductCard key={product._id} product={product}/>
                    ))}
                </div>
            </section>
        )}
      </div>
    </div>
  )
}

export default ProductDetailPage
