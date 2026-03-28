import React from 'react'
import { Search, ShoppingCart , Menu , X, User} from "lucide-react";
import { useCart } from '../Ui/CartContext';
import { Link } from 'react-router-dom';
import { useState } from "react";

const Header = () => {
    const { totalItems } = useCart();
    const [mobileMenuOpen , setMobileMenuOpen] = useState(false);
  return (
    <header className='bg-[#F6F1E8] border-b border-[#2B2B2B]/10 sticky top-0 z-50'>
        <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8 py-4 md:py-6'>
            <div className='flex items-center justify-between'>
              {/* Logo */}
              <Link to='/' className='flex items-center gap-2'>
                  <span className='text-2xl md:text-3xl text-[#7A2E2E]' style={{ fontFamily: "Playfair display , inter"}}>
                  Gauragamitra</span>
              </Link>
               
               {/* Navigation  */}
              <nav className='hidden lg:flex items-center gap-6 xl:gap:8'>
                 <Link to='/' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Home
                 </Link>
                 <Link to='/shop' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Shop
                 </Link>
                 <Link to='/shop?category=oils' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Oils
                 </Link>
                 <Link to='/shop?category=honey' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Honey
                 </Link>
                 <Link to='/shop?category=spices' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Spices
                 </Link>
                 <Link to='/about' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  About
                 </Link>
                 <Link to='/contact' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  Contact
                 </Link>
                 
              </nav>  
                    
              <div className='flex gap-8'>
                <Link 
                  to="/login"
                  className='flex items-center gap-2 text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'>
                  <User size={20}/>
                  <span className='text-sm'>Account</span>
                </Link>
                <Link to='/cart' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors relative'>
                  <ShoppingCart className='w-5 h-5'/>
                  {totalItems > 0 && 
                  <span className='absolute -top-2 -right-2 bg-[#7A2E2E] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                    {totalItems}
                  </span>}
                </Link>
              </div>

                {/* Mobile Menu Button  & Cart     */}
                <div className='flex lg:hidden items-center gap-4'>
                  {/* <Link to='/cart' className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors relative'>
                    <ShoppingCart className='w-5 h-5'/>
                    {totalItems > 0 && (
                      <span className='absolute -top-2 -right-2 bg-[#7A2E2E] text-[#F6F1E8] rounded-full w-5 h-5 flex items-center justify-centert text-xs'>
                        {totalItems}
                      </span>
                    )}
                  </Link> */}
                  <button
                    onClick={()=>setMobileMenuOpen(!mobileMenuOpen)}
                    className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colors'
                    aria-label='Togle menu'>
                      {mobileMenuOpen ? <X className='w-6 h-6'/> : <Menu className='w-6 h-6'/>}
                  </button>
                </div>
            </div>

            {/* Mobile navigation */}
            {mobileMenuOpen && (
              <nav className='lg:hidden pt-4 pb-2 flex flex-col gap-3'>
                <Link 
                  to='/'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Home
                </Link>
                <Link 
                  to='/shop'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Shop
                </Link>
                <Link 
                  to='/shop?category=oils'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Oils
                </Link>
                <Link 
                  to='/shop?category=honey'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Honey
                </Link>
                <Link 
                  to='/shop?category=spices'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Spices
                </Link>
                <Link 
                  to='/about'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  About
                </Link>
                <Link 
                  to='/contact'
                  className='text-[#2B2B2B] hover:text-[#7A2E2E] transition-colrs py-2'
                  onClick={()=>setMobileMenuOpen(false)}>
                  Contact
                </Link>
              </nav>
            )}
        </div>
    </header>
  );
}

export default Header
