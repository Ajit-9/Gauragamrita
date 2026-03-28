import React from 'react'
import { Link } from 'react-router-dom'

const CategoryCard = ({title , image , category}) => {
  return (
    <Link to={`/shop?category=${category}`} className='group block'>
        <div className='bg-[#E8E1D6] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all'>
            <div className='aspect-4/3 overflow-hidden'>
                <img 
                    src={image}
                    alt={title}
                    className='w-full h-full object-cover group-hover:scale-105 '
                />
            </div>

            <div className='p-6 text-center'>
                <h3 
                    className='text-xl text-[#2B2B2B]'
                    style={{fontFamily: "Playfair display , inter"}}>
                    {title}
                </h3>
            </div>
        </div>
    </Link>
  );
}

export default CategoryCard
