import React from 'react'
import { Droplet, Leaf, Shield, Sprout} from "lucide-react";

const WhyChooseUs = () => {
    const features = [
        {
            icon: Droplet,
            title: "Cold Pressing",
            description: "Traditional cold-pressing method preserves natural nutrients and flavour without heat or chemicals."
        },
        {
            icon: Sprout,
            title: "Wood Pressing",
            description: "Ancient wooden ghani technique extracts oil at low temperatures for maximum health benefits."
        },
        {
            icon: Leaf,
            title: "Natural Sourcing",
            description: "Ingredients sourced directly from organic farm and pure forest regions."
        },
        {
            icon: Shield,
            title: "No Chemicals",
            description: "Completely free from additives, preservatives, and chemical processing."
        }
    ];
  return (
    <section className='py-20 bg-white'>
        <div className='max-w-360 mx-auto px-6'>
            <div className='text-center mb-12 space-y-4'>
                <h2 className='text-3xl md:text-4xl text-[#2B2B2B] font-[Playfair] '>Our Process</h2>
                <p className='text-lg text-[#2B2B2B]/70 max-w-2xl mx-auto'>
                    We follow time-honored traditional methods to bring you the purest, most nutritious
                    products for your kitchen.</p>
            </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {features.map((feature, index)=>{
                const Icon = feature.icon;
                return(
                    <div
                        key={index}
                        className='text-center space-y-4 p-6 rounded-lg hover:bg-[#E8E1D6]/30 transition-colors'

                    >
                        <div className='inline-flex items-center justify-center w-16 h-16 bg-[#5C6B3C]/10 rounded-full'>
                        <Icon className='h-8 w-8 text-[#5C6B3C]'/>
                        </div>
                        <h3 className='text-xl text-[#2B2B2B] font-[Playfair_Display]'>{feature.title}</h3>
                        <p className='text-[#2B2B2B]/70 text-sm leading-relaxed'>{feature.description}</p>
                    </div>
                );
            })}
            </div>
        </div> 
    </section>
  )
}

export default WhyChooseUs
