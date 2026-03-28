import React from 'react'
import { useCart } from '../Ui/CartContext'
import { ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
    const {items = [] , removeFromCart, updateQuantity, totalPrice } = useCart();

    if(items.length === 0){
        return(
            <div className='py-16 md:py-24 text-center px-4'>
                <ShoppingBag className='w-12 h-12 md:w-16 md:h-16 text-[#7A2E2E] mx-auto mb-4 md:mb-6' />
                <h1 className='text-2xl md:text-3xl text-[#7A2E2E] mb-3 md:mb-4' style={{fontFamily:"Playfair , inter"}}>
                Your cart is empty
                </h1>
                <p className='text-sm md:text-base text-[#6B6B6B] mb-6 md:mb-8'>Add some products to get started</p>
                <Link
                    to='/shop'
                    className='inline-block bg-[#7A2E2E] text-[#F6F1E8] py-3 md:py-4  px-6 md:px-8 text-sm md:text-base rounded-lg hover:bg-[5C2121] transition-colors'>
                    Shop Now
                </Link>
            </div>
        );
    }
  return (
    <div className='py-8 md:py-12'>
        <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl text-[#7A2E2E] mb-3 md:mb-4' style={{fontFamily:"Playfair , inter"}}>
            Shopping Cart
            </h1>

            <div className='grid grid-cols-1 lg:grid-cols-[1fr_350px] xl:grid-cols-[1fr_400px] gap-8 md:gap-12'>
                {/* Cart Items */}
                <div>
                    {items.map((item)=>(
                        <div key={item.id} className='bg-[#E8E1D6] rounded-lg p-4 md:p-6 flex gap-4 md:gap-6 '>
                            <img 
                                src={item.image}
                                alt={item.name}
                                className='w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg shrink-0'
                            />
                            <div className='flex-1 min-w-0'>
                                <h3 className='text-base md:text-lg text-[#2B2B2B] mb-1 truncate' style={{fontFamily:"Playfair , inter"}}>
                                    {item.name}
                                </h3>
                                <p className='text-xs md:text-sm text-[#6B6B6B] mb-2'>{item.size}</p>
                                <p className='text-base md:text-lg text-[#7A2E2E]' style={{fontFamily:"Playfair , inter"}}>
                                &#8377;{item.price}
                                </p>
                            </div>
                            <div className='flex flex-col items-end justify-between'>
                                <button
                                    onClick={()=> removeFromCart(item.id)}
                                    className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>    
                                    <Trash2 className='h-5 w-5'/>
                                </button>
                                <div className='flex items-center gap-3'>
                                <button
                                    onClick={()=> updateQuantity(item.id, item.quantity-1)}
                                    className='w-8 h-8 rounded border-2 border-[#2B2B2B]/20 hover:border-[#7A2E2E] transition-colors'>
                                    -
                                    </button>
                                <span>{item.quantity}</span>
                                <button
                                    onClick={()=> updateQuantity(item.id, item.quantity+1)}
                                    className='w-8 h-8 rounded border-2 border-[#2B2B2B]/20 hover:border-[#7A2E2E] transition-colors'>
                                +
                                </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cart Summary */}
                <div className='bg-[#E8E1D6] rounded-lg p-8 h-fit sticky top-24'>
                    <h2 className='text-2xl text-[#2B2B2B] mb-6' style={{fontFamily:"Playfair , inter"}}>
                        Order Summary
                    </h2>

                    <div className='space-y-3 mb-6'>
                        <div className='flex justify-between text-[#2B2B2B]'>
                            <span>Subtotal</span>
                            <span>&#8377;{totalPrice}</span>
                        </div>
                        <div className='flex justify-between text-[#2B2B2B]'>
                            <span>Shipping</span>
                            <span className='Shipping'>Free</span>
                        </div>
                        <div className='border-t border-[#2B2B2B]/10 pt-3 flex justify-between text-lg'>
                            <span className='text-[#2B2B2B]' style={{fontFamily:"Playfair , inter"}}>Total</span>
                            <span className='text-[#2B2B2B]' style={{fontFamily:"Playfair , inter"}}>&#8377;{totalPrice}</span>
                        </div>
                    </div>

                    <Link
                        to='/checkout'
                        className='w-full bg-[#7A2E2E] text-[#F6F1E8] px-8 py-4 rounded-lg hover:bg-[#5C2121] block transition-colors text-center'>
                        Proceed to Checkout
                    </Link>

                    <Link
                        to='/shop'
                        className='w-full text-[#5C6B3C]  px-8 py-4 rounded-lg hover:underline block text-center transition-colors'>
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CartPage
