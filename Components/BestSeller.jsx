import React from 'react'
import {ShoppingCart, Star, Tag} from "lucide-react"
const BestSeller = () => {
    const products= [
        {
            name:"Cold Pressed Black Mustard Oil",
            category: "Oil",
            size: "1 Litre",
            price:425,
            image:"https://images.unsplash.com/photo-1757801333068-d52a3e448cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwcHJlc3NlZCUyMG9pbCUyMGJvdHRlxlbnwxfHx8fDE3NzMzMTAxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            badge: "Oil",
            badgeColor: "#5C6B3C",
            rating:5,
            review:35
        },
        {
            name:"Jamun Honey",
            category: "Honey",
            size: "250ml",
            price:350,
            image:"https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leSUyMGphciUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc3MzMwMjU3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            badge: "Honey",
            badgeColor: "#7A2E2E",
            rating:5,
            review:350
        },
        {
            name:"Red Chilli Powder",
            category: "Spice",
            size: "100ml",
            price:120,
            image:"https://images.unsplash.com/photo-1719139830243-766eb3837646?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjB3b29kZW4lMjBib3dsc3xlbnwxfHx8fDE3NzMzMTAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            badge: "Spices",
            badgeColor: "#CD5C5C",
            rating:5,
            review:450
        },
        {
            name:"Wood Presses Groundnut Oil",
            category: "Oil",
            size: "1 Litre",
            price:380,
            image:"https://images.unsplash.com/photo-1757801333068-d52a3e448cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwcHJlc3NlZCUyMG9pbCUyMGJvdHRlxlbnwxfHx8fDE3NzMzMTAxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            badge: "Oil",
            badgeColor: "#5C6B3C",
            rating:5,
            review:600
        }
    ];
  return (
    <section className='py-20 bg-[#F6F1E8]'>
        <div className='max-w-360 mx-auto px-6'>
                <h2 className='text-3xl md:text-4xl text-[#2B2B2B] mb-12 text-center font-[Playfair]'>Best Selling </h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {products.map((product , index)=>(
                   <div
                   key={index}
                   className='bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300'>
                   <div className='relative aspect-square overflow-hidden bg-[#E8E1D6]'>
                        <img 
                            src={product.image}
                            alt={product.name}
                            className='w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer'
                        />
                        <div className='absolute top-4 right-4 px-3 py-1 rounded-full text-white text-xs'
                        style={{ backgroundColor: product.badgeColor}}>
                            {product.badge}
                        </div>
                   </div>
                   <div className='p-5 space-y-3'>
                        <h3 className='text-lg text-[#2B2B2B] font-[Playfair] leading-snug '>{product.name}</h3>
                        <div className='flex items-center mb-3'>
                            {[...Array(product.rating)].map((_, i)=>(
                                <Star 
                                    key={i}
                                    className='h-4 w-4 fill-[#E9A825] text-[#E9A825]'
                                />
                            ))}
                            <span className='ml-2 text-sm text-[#3E2723]/60'>
                                ({product.review})
                            </span>
                        </div>

                        <div className='flex items-center justify-between'>
                            <span className='text-2xl text-[#8B0000]'>
                                &#8377;{product.price}
                            </span>
                            <button className='bg-[#7A2E2E] p-2.5 text-white px-4 py-2 rounded-lg hover:bg-[#7A2E2E]/90 transition-colors'>
                                <ShoppingCart className='w-5 h-5'/>
                            </button>
                        </div>
                    </div>
                   </div> 
                ))}
            </div>
        </div>
    </section>
  )
}

export default BestSeller
