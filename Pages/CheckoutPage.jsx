
import { useEffect, useState } from 'react';
import { useCart } from '../Ui/CartContext';
import { useNavigate, useSearchParams } from 'react-router-dom';

const CheckoutPage = () => {
    const { items, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData , setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',    
    });

    const handleSubmit = async (e) =>{
        e.preventDefault();

        const orderData =   {
            items: items.map(item => ({
                productId: item._id || item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            totalAmount: totalPrice,
            shippingAddress: `${formData.address}, ${formData.city}, ${formData.state}, ${formData.pincode}`
        };

        try{
            const res= await fetch("http://localhost:5000/api/orders" , {
                method: "POST" ,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });
            const data = await res.json();

            console.log("Order success:" , data);

            clearCart();

            navigate("/orders");
        }catch (error){
            console.log("Order Error:" , error);
        }
    };

    const handleChange= (e) => {
        setFormData((prev)=>({
            ...prev, [e.target.name]:e.target.value
        }));   
    };

    useEffect(() => {
        if(!items || items.length === 0){
        navigate('/cart');
        }
    } , [items , navigate]);

  return (
    <div className='py-8 md:py-12'>
        <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
            <h1 
                className='text-3xl md:text-4xl lg:text-5xl text-[#7A2E2E] mb-8 md:mb-12'
                style={{fontFamily:"Playfair , inter"}}>
                Checkout
            </h1>

            <div className='grid grid-cols-1 lg:grid-cols-[1fr_350px] xl:grid-cols-[1fr_400px] gap-8 md:gap-12'>
                {/* Checkout Form */}
                <form  onSubmit={handleSubmit} className='space-y-6'>
                    <div className='bg-[#E8E1D6] rounded-lg p-6 md:p-8'>
                        <h2 className='text-xl md:text-2xl text-[#2B2B2B] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                            Shipping Information
                        </h2>

                        <div className='space-x-4'>
                            <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    Full Name *
                                </label>
                                <input 
                                    type='text'
                                    name='name'
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>

                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    Email *
                                </label>
                                <input 
                                    type='email'
                                    name='email'
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>
                            <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    Phone *
                                </label>
                                <input 
                                    type='tel'
                                    name='phone'
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    Address *
                                </label>
                                <textarea
                                    name='address'
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>

                            <div>
                                <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    City *
                                </label>
                                <input 
                                    type='text'
                                    name='city'
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>
                            <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    State *
                                </label>
                                <input 
                                    type='text'
                                    name='state'
                                    required
                                    value={formData.state}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>
                            <div>
                                <label className='block text-sm md:text-base text-[#2B2B2B] mb-2'>
                                    PinCode *
                                </label>
                                <input 
                                    type='text'
                                    name='pincode'
                                    required
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                />
                            </div>
                            </div>
                        </div>
                    </div>

                    <button 
                        type='submit'
                        className='w-full bg-[#7A2E2E] text-[#F6F1E8] px-8 py-4 rounded-lg hover:bg-[#5C2121] transition-colors'>
                        Place Order
                    </button>
                </form>


                {/* Order Summary */}
                <div className='bg-[#E8E1D6] rounded-lg p-8 h-fit sticky top-24'>
                    <h2 className='text-2xl text-[#2B2B2B] mb-6' style={{fontFamily:"Playfair , inter"}}>
                        Order Summary
                    </h2>

                    <div className='space-y-4 mb-6'>
                        {items.map((item)=>(
                            <div key={item.id} className='flex gap-3'>
                                <img 
                                    src={item.image}
                                    alt={item.name}
                                    className='w-16 h-16 rounded object-cover'
                                />
                                <div className='flex-1'>
                                    <p className='text-sm text-[#2B2B2B]'>{item.name}</p>
                                    <p className='text-xs text-[#6B6B6B]'>{item.size} * {item.quantity}</p>
                                </div>
                                <span className='text-[#2B2B2B]'>{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>      

                    <div className='space-y-3 pt-6 border-t border-[#2B2B2B]/10'>
                        <div className='flex justify-between text-[#2B2B2B]'>
                            <span>Subtotal</span>
                            <span>{totalPrice}</span>
                        </div>
                        <div className='flex justify-between text-[#2B2B2B]'>
                            <span>Shipping</span>
                            <span className='text-[#2B2B2B]'>Free</span>
                        </div>
                        <div className='border-t border-[#2B2B2B]/10 pt-3 flex justify-between text-lg'>
                            <span className='text-[#2B2B2B]' style={{fontFamily:"Playfair , inter"}}>Total</span>
                            <span className='text-[#2B2B2B]' style={{fontFamily:"Playfair , inter"}}>&#8377;{totalPrice}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CheckoutPage
