import React from 'react'
import { ArrowRight } from 'lucide-react'
const FeatureSection = () => {
    const categories = [
        {
            name: "Cold Pressed Oils",
            images: "https://images.unsplash.com/photo-1759749597884-097d3dd6e3ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwb2lsJTIwYm90dGxlcyUyMGtpdGNoZW4lMjBwcmVtaXVtJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzI2OTE4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            description: "Traditional wood-pressed cooking oils for authentic taste"
        },
        {
            name: "Natural Honey",
            images: "https://images.unsplash.com/photo-1759442727303-4c08421317d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaG9uZXklMjBqYXIlMjBnb2xkZW58ZW58MXx8fHwxNzcyNjkxODUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            description: "Raw forest honey harvested from pure sources"
        },
        {
            name: "Fresh Ground Spices",
            images: "https://images.unsplash.com/photo-1624589879786-c5bd7db6f88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm91bmQlMjBzcGljZXMlMjBpbmRpYW4lMjBib3dsc3xlbnwxfHx8fDE3NzI2OTE4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            description: "Aromatic spices freshly ground for maximum flavour"
        },
        {
            name: "Refill Packs",
            images: "https://images.unsplash.com/photo-1750751860244-defb08e07f00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZpbGwlMjBjb250YWluZXJzJTIwc3VzdGFpbmFibGUlMjBwYWNrYWdpbmd8ZW58MXx8fHwxNzcyNjkxODUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            description: "Eco-friendly refill options to reduce waste"
        }
    ];
  return (
    <section className='py-20 bg-white'>
        <div className='max-w-360 mx-auto px-6'>
                <h2 className='font-[Playfair] text-3xl md:text-4xl text-[#2B2B2B] text-center mb-12'>
                    Shop By Category
                </h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {categories.map((category , index)=>(
                    <div
                    key={index}
                    className='group cursor-pointer bg-[#E8E1D6] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all  duration-200'>
                    <div className='aspect-square  overflow-hidden'>
                        <img 
                            src={category.images}
                            alt={category.name}
                            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                        />
                    </div>
                    <div className=' p-6 space-y-3'>
                        <h3 className='text-xl text-[#2B2B2B] mb-2'>{category.name}</h3>
                        <p className='text-sm text-[#2B2B2B]/70 leading-relaxed'>{category.description}</p>
                        <button className='flex items-center gap-2 text-[#7A2E2E] hover:gap-3 transition-all group'>
                            <span>
                                Explore
                            </span>
                            <ArrowRight className='w-4 h-4'/>
                        </button>
                    </div>
                    </div>
                ))}  
            </div>
        </div>
    </section>
  )
}

export default FeatureSection
