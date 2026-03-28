import React from 'react'
// import ImageWithFallback from '../Ui/ImageWithFallback'
// import spices from '../assets/images/spices.webp'

const Hero = () => (
  <section className='bg-[#F6F1E8] py-20 md:py-32'>
    <div className='mx-auto max-w-360 px-6'>
      <div className='grid md:grid-cols-2 gap-12 items-center'>
        {/* Left Box */}
        <div className='space-y-6'>
          <h1 className='text-4xl md:text-6xl leading-tight text-[#2B2B2B] font-[Playfair]'>
            Pure & Traditional Kitchen Essentials
          </h1>
          <p className='text-lg text-[#2B2B2B]/80 leading-relaxed'>
            Cold-pressed oils, raw forest honey, and freshly ground spices crafted with traditional methods.
          </p>
          <div className='flex flex-wrap gap-4 pt-4'>
            <button className='px-8 py-3 bg-[#7A2E2E] text-white rounded-lg hover:bg-[#7A2E2E]/90 transition-colors shadow-sm'>
              Shop Collection
            </button>
            <button className='px-8 py-3 bg-white text-[#7A2E2E] rounded-lg hover:bg-[#E8E1D6] transition-colors shadow-sm border border-[#7A2E2E]/20'>
              Learn Our Process
            </button>
          </div>
        </div>
        {/* Right Box  */}
        <div className='relative'>
          <div className='rounded-2xl overflow-hidden shadow-xl'>
            <img
              src="https://images.unsplash.com/photo-1754859920236-4fb5523fad67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXN0YXJkJTIwb2lsJTIwYm90dGxlJTIwd29vZGVuJTIwc3BpY2VzfGVufDF8fHx8MTc3MzMxMDEzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Premium kitchen essentials - oils , honey , spices"
              className='w-full h-100 md:h-125 object-cover' />
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Hero
