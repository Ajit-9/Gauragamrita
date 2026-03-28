import React from 'react'
import { Mail, Phone } from 'lucide-react'
import { FaFacebookF , FaInstagram , FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-[#F6F1E8] border-t border-[#E8E1D6]'>
        <div className='max-w-360 mx-auto px-6 py-12'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8'>
                {/* Brand Section */}
                <div className='space-y-4'>
                    <h3 className='text-2xl mb-4 text-[#7A2E2E] font-[Playfair]'>
                        Gauragamrita
                    </h3>
                    <p className='text-[#2B2B2B]/70 text-sm leading-relaxed'>
                        Bringing pure, traditional kitchen essentials crafted with time-honored methods.
                        Experience the authentic taste of nature.
                    </p>
                </div>    
                {/* Quick Links */}
                    <div className='space-y-4 '>
                        <h4 className='text-lg text-[#2B2B2B] font-[Playfair] '>Quick Links</h4>
                        <nav className='flex flex-col gap-2'>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Home
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Shop
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                About Us
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Our Process
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Contact
                            </a>
                        </nav>
                    </div>

                {/* Product Categories */}
                <div className='space-y-4'>
                    <h4 className='text-lg text-[#2B2B2B] font-[Playfair]'>Products</h4>
                        <nav className='flex flex-col gap-2'>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Cold Presses Oils
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Natural Honey
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Fresh Ground Spices
                            </a>
                            <a className='text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                Refill Packs
                            </a>
                        </nav>
                </div>

                {/* Contact Us */}
                <div className='space-y-4'>
                    <h4 className='text-lg text-[#2B2B2B] font-[Playfair]'>Contact Us</h4>
                        <div className='space-y-3'>
                            <a href='#'
                            className='flex items-center gap-2 text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                <Phone className='w-4 h-4'/>
                                +91 123 456 7890
                            </a>

                            <a href='mailto:hello@gauragamrita.com'
                            className='flex items-center gap-2 text-sm text-[#2B2B2B]/70 hover:text-[#7A2E2E] transition-colors'>
                                <Mail className='w-4 h-4'/>
                                hello@gauragamrita.com
                            </a>

                            <div className='flex gap-3 pt-2'>
                            <a href='#' 
                            className='p-2 bg-[#E8E1D6] rounded-lg  hover:bg-[#7A2E2E] hover:text-white transition-colors'
                            aria-label='Facebook'>
                                <FaFacebookF className='h-5 w-5'/>
                            </a>
                            <a href='#' 
                            className='p-2 bg-[#E8E1D6] rounded-lg  hover:bg-[#7A2E2E] hover:text-white transition-colors'
                            aria-label='Instagram'>
                                <FaInstagram className='h-5 w-5'/> 
                            </a>
                            <a href='#' 
                            className='p-2 bg-[#E8E1D6] rounded-lg  hover:bg-[#7A2E2E] hover:text-white transition-colors'
                            aria-label='Twitter'>
                                <FaTwitter className='h-5 w-5'/>
                            </a>
                        </div>
                    </div>
                </div>    
            </div>
                {/* Divider */}
                <div className='border-t border-[#E8E1D6] my-8'></div>
                {/* CopyRight */}
                <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#2B2B2B]/60'>
                    <p>
                        &copy; 2026 Gauragamrita. All rights reserved.
                    </p>
                    <div className='flex gap-6'>
                        <a href='#'
                        className='hover:text-[#7A2E2E] transition-colors'>
                            Privacy Policy
                        </a>
                        <a href='#'
                        className='hover:text-[#7A2E2E] transition-colors'>
                            Term Of Service
                        </a>
                    </div>
                </div>
        </div>
    </footer>
  )
}

export default Footer
