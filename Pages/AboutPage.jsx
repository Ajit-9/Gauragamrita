import React from 'react'

const AboutPage = () => {
  return (
    <div className='py-8 md:py-12 bg-[#F6F1E8]'>
        <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
             {/* Hero Section */}
             <div className='text-center mb-12 md:mb-16'>
                <h1 className='text-3xl md:text-4xl lg:text-5xl text-[#7A2E2E] mb-4 md:mb-6 ' style={{fontFamily: "Playfair , inter"}}>Our Story</h1>
                <p className='text-[#2B2B2B] text-base md:text-lg max-w-3xl leading-relaxed mx-auto'>Gauragamrita is rooted in the belief that the best food comes from traditional methods and natural ingredients.
                We're dedicated to bring you authentic, pure product that honor the age-old Indian culinary traditions.</p>
             </div>

             {/* Mission Section */}
             <section className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24'>
                <div className='rounded-lg overflow-hidden shadow-lg'>
                    <img 
                        src="https://images.unsplash.com/photo-1768689033119-c3ac1e437d20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG9pbCUyMHByZXNzaW5nfGVufDF8fHx8MTc3MzMxMDEzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt='Traditional oil pressing'
                        className='w-full h-75 md:h-100 object-cover'
                    />
                </div>
                <div>
                    <h2 className='text-2xl md:text-3xl text-[#7A2E2E] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                        Traditional Oil Extraction
                    </h2>
                    <p className='text-sm md:text-base text-[#2B2B2B] mb-3 md:mb-4 leading-relaxed'>
                        Our cold pressed and wood pressed oils are extracted using traditional methods that have been 
                        passed down through generations. We use wooden ghani (traditional press) and maintain low temperatures
                        to preserve the natural nutrients, aroma , and flavor.
                    </p>
                    <p className='text-sm md:text-base text-[#2B2B2B] leading-relaxed'>
                        Unlike commercial refined oils, our oils retain their natural goodness - omega fatty acids , 
                        antioxidents, anf vitamins that are essentials for good health.
                    </p>
                </div>
             </section>

             {/* Honey Sourcing */}
             <section className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24'>
                <div className='rounded-lg overflow-hidden shadow-lg'>
                    <img 
                        src="https://images.unsplash.com/photo-1652340183977-9e22fe41870c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBob25leSUyMGphcnxlbnwxfHx8fDE3NzMzMTAxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt='Natural honey sourcing'
                        className='w-full h-75 md:h-100 object-cover'
                    />
                </div>
                <div>
                    <h2 className='text-2xl md:text-3xl text-[#7A2E2E] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                        Natural Honey Sourcing
                    </h2>
                    <p className='text-sm md:text-base text-[#2B2B2B] mb-3 md:mb-4 leading-relaxed'>
                        We partner directly with tribal communities and beekeepers who sustainably harvest honey from pristine
                        forests and organic farms. Our honey is raw, unprocessed, and never heated or pasteurized.
                    </p>
                    <p className='text-sm md:text-base text-[#2B2B2B] leading-relaxed'>
                        Each vaariety - from wild forest honey to monofloral jamun honey - captures the unique 
                        essence of its source, offering distinct flavors and health benefits.
                    </p>
                </div>
             </section>

             {/* Spices */}

             <section className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24'>
                <div className='rounded-lg overflow-hidden shadow-lg'>
                    <img 
                        src="https://images.unsplash.com/photo-1719139830243-766eb3837646?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjB3b29kZW4lMjBib3dsc3xlbnwxfHx8fDE3NzMzMTAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt='Fresh spices'
                        className='w-full h-75 md:h-100 object-cover'
                    />
                </div>
                <div>
                    <h2 className='text-2xl md:text-3xl text-[#7A2E2E] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                        Fresh Ground Spices
                    </h2>
                    <p className='text-sm md:text-base text-[#2B2B2B] mb-3 md:mb-4 leading-relaxed'>
                        Our spices are stone ground in small batches to preserve their essential oils and aromatix
                        compounds. We source directly from farmers whor grew premium quality spices without 
                        harmful pesticides.
                    </p>
                    <p className='text-sm md:text-base text-[#2B2B2B] leading-relaxed'>
                        From vibrant red chilli powder to fragrant coriander, each spice is ground fresh and packed immediately
                        to lock in flavor , ensuring you get the authentic taste of India in every dish.
                    </p>
                </div>
             </section>

             {/* Our Values */}
             <section className='bg-linear-to-br from-[#5C6B3C]/10 to-[#E8E1D6]/50 rounded-lg p-8 md:p-12 lg:p-16 text-center'   >
                <h2 className='text-2xl md:text-3xl text-[#7A2E2E] mb-2 md:mb-3 ' style={{fontFamily:"Playfair , inter"}}>
                    Our Values
                </h2>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12'>
                    <div>
                        <h3 className='text-lg md:text-xl text-[#2B2B2B] mb-2 md:mb-3' style={{fontFamily:"Playfair , inter"}}>
                            Authenticity
                        </h3>
                        <p className='text-sm md:text-base text-[#6B6B6B] leading-relaxed'>
                            We never compromise on traditional methods or use use artificial additives. What you get is pure, 
                            authentic, and natural.
                        </p>
                    </div>
                    <div>
                        <h3 className='text-lg md:text-xl text-[#2B2B2B] mb-2 md:mb-3' style={{fontFamily:"Playfair , inter"}}>
                            Sustainability
                        </h3>
                        <p className='text-sm md:text-base text-[#6B6B6B] leading-relaxed'>
                            From eco-friendly packaging to supporting local farmers, we're commited to practices that 
                            benefit both people and planet.
                        </p>
                    </div>
                    <div>
                        <h3 className='text-lg md:text-xl text-[#2B2B2B] mb-2 md:mb-3' style={{fontFamily:"Playfair , inter"}}>
                            Quality
                        </h3>
                        <p className='text-sm md:text-base text-[#6B6B6B] leading-relaxed'>
                            Every product is carefully tasted and selected to meet our high standards, ensuring you receive
                            only the best.
                        </p>
                    </div>
                </div>
             </section>
        </div>
    </div>
  )
}

export default AboutPage
