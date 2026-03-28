import { Recycle } from 'lucide-react'
import React from 'react'

const FeatureSection2 = () => {
  return (
    <section className='py-20 bg-[#5C6B3C]'>
        <div className='max-w-360 mx-auto px-6'>
            <div className='grid md:grid-cols-2 gap-12 items-center'>
                {/* Left Content */}
                <div className='space-y-6 text-white'>
                    <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20'>
                        <Recycle className='w-8 h-8'/>
                    </div>
                    <h2 className='text-3xl md:text-4xl leading-tight'>
                        Better for Your Kitchen. Better for Planet
                    </h2>
                    <p className='text-lg text-white/90 leading-relaxed'>
                        Our eco-friendly refill pack helps reduce plastic waste while keeping your kitchen stocked with premium organic
                        essentials. Simple return your empty containers and get them refilled at a discounted price.
                    </p>
                    <ul className='spaxe-y-3'>
                        <li className='flex items-starts gap-3'>
                            <span className='w-6 h-6 bg-white/20 flex items-center justify-center rounded-full shrink-0 mt-0.5'>
                                ✓
                            </span>
                            <span>
                                Reduce single-use plastic by upto 80%
                            </span>
                        </li>
                        <li className='flex items-starts gap-3'>
                            <span className='w-6 h-6 bg-white/20 flex items-center justify-center rounded-full shrink-0 mt-0.5'>
                                ✓
                            </span>
                            <span>
                                Save money with our refill discount program
                            </span>
                        </li>
                        <li className='flex items-starts gap-3'>
                            <span className='w-6 h-6 bg-white/20 flex items-center justify-center rounded-full shrink-0 mt-0.5'>
                                ✓
                            </span>
                            <span>
                                Support sustainable farming practices
                            </span>
                        </li>
                    </ul>
                    <button className='px-8 py-3 bg-white text-[#5C6B3C] rounded-lg hover:bg-white/95 transition-colors shadow-sm mt-4'>
                        Explore Refill Packs
                    </button>
                </div>

                {/* Right Content */}
                <div className='relative'>
                    <div className='rounded-2xl overflow-hidden shadow-xl'>
                        <img 
                            src="https://images.unsplash.com/photo-1750751860244-defb08e07f00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZpbGwlMjBjb250YWluZXJzJTIwc3VzdGFpbmFibGUlMjBwYWNrYWdpbmd8ZW58MXx8fHwxNzcyNjkxODUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                            alt='Sustainable refill containers'
                            className='w-full h-100 obhect-cover'
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default FeatureSection2
