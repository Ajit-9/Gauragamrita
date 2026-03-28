import React from 'react'
import {Star , Quote} from 'lucide-react'
const Testimonial = () => {
    const Testimonial = [
        {
            name:"Priya Sharma" ,
            role:"Home Chef",
            content:"The mustard oil is absolutely pure! You can taste the difference. It reminds me of the oil my grandmother used to make. Highly recommend!",
            rating:5
        },
        {
            name:"Michael Chen" ,
            role:"Restaurant Owner",
            content:"Finally found authentic cold-pressed oils in the city. The quality is exceptional and the packaging is eco-friendly. Worth every rupee.",
            rating:5
        },
        {
            name:"Priya Patel" ,
            role:"Food Blogger",
            content:"As someone who grew up with authentic Indian cuisine, I can confidently say these are the real deal. Absolutely love it!",
            rating:5
        },
        {
            name:"Ankit Verma" ,
            role:"Food Blogger",
            content:"Fresh ground spices that actually smell and taste authentic. The red chilli powder has the perfect heat level. Will definitely reorder.",
            rating:5
        },
    ]
  return (
    <section className='py-20 bg-[#F6F1E8]'>
        <div className='max-w-360 mx-auto px-6'>
                <h2 className='text-[#2B2B2B] text-3xl md:text-4xl text-center font-[Playfair] mb-12'>What Our Customers Say</h2>
            <div className='grid gris-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {Testimonial.map((testimonial, index)=>(
                    <div
                    key={index}
                    className='bg-white p-6  rounded-lg shadow-sm hover:shadow-md transition-shadow space-y-4 relative'>
                        <Quote className='h-10 w-10 text-[#7A2E2E] mb-4 opacity-50'/>
                        <div className='flex mb-4'>
                            {[...Array(testimonial.rating)].map((_, i)=>(
                                <Star 
                                    key={i}
                                    className='h-4 w-4 fill-[#7A2E2E] text-[#7A2E2E]'/>
                            ))}
                        </div>
                        <p className='text-[#2B2B2B]/80 text-sm mb-6 leading-relaxed'>
                            {testimonial.content}
                        </p>

                        <div>
                            <p className='text-[#2B2B2B] mb-1'>
                                {testimonial.name}
                            </p>
                            <p className='text-[#2B2B2B]/60 text-sm'>
                                {testimonial.role}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Testimonial
