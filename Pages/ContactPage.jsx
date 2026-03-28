import { Mail } from 'lucide-react';
import { useState } from 'react'

const ContactPage = () => {
    const [formdata, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    })

    const [submitData , setSubmitData] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitData(true);

        setTimeout(()=>{
            setSubmitData(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    const handleChange = (e) =>{
        setFormData((prev)=>({
            ...prev, [e.target.name]: e.target.value,
        }));
    }
    return (
        <div className='py-8 md:py-12 bg-[#F6F1E8]'>
            <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
                <div className='text-center mb-12 md:mb-16'>
                    <h1 className='text-3xl md:4xl lg:5xl text-[#7A2E2E] mb-4 md:mb-6' style={{fontFamily:"Playfair, inter"}}>
                    Get in Touch
                    </h1>
                    <p className='text-base md:text-lg text-[#2B2B2B] mx-auto max-w-2xl leading-relaxed'>
                    we'd lover to hear from you. Whether you have a question about our products, need
                    assistance, or just want to share feedback, we're here to help.
                    </p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16'>
                    {/* Contact Form */}
                    <div className='bg-[#E8E1D6] rounded-lg p-6 md:p-8'>
                        <h2 className='text-xl md:text-2xl text-[#2B2B2B] mb-4 md:mb-6' style={{fontFamily:"Playfair , inter"}}>
                            Send us a Message
                        </h2>

                        {submitData ? (
                            <div className='bg-[#5C6B3C]/10 border border-[#5C6B3C] text-[#5C6B3C] rounded-lg p-6 text-center'>
                                <p className='text-base md:text-lg'>Thank you for contacting us!</p>
                                <p className='text-sm mt-2'>We'll get back to you soon</p>
                            </div>
                        ):(
                            <form onSubmit={handleSubmit} className='space-y-4' >
                                <div>
                                    <label className='block text-xm md:text-base text-[#2B2B2B] mb-2'>Name *</label>
                                    <input 
                                        type='text'
                                        name='name'
                                        required
                                        value={formdata.name}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                    />
                                </div>
 
                                <div>
                                    <label className='block text-xm md:text-base text-[#2B2B2B] mb-2'>Email *</label>
                                    <input 
                                        type='email'
                                        name='email'
                                        required
                                        value={formdata.email}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                    />
                                </div>

                                <div>
                                    <label className='block text-xm md:text-base text-[#2B2B2B] mb-2'>Message *</label>
                                    <textarea 
                                        name='message'
                                        required
                                        value={formdata.message}
                                        onChange={handleChange}
                                        rows={6}
                                        className='w-full px-4 py-3 rounded-lg bg-[#F6F1E8] border-2 border-transparent focus:border-[#7A2E2E] outline-none transition-colors text-sm md:text-base'
                                    />
                                </div>

                                <button 
                                    type='submit'
                                    className='w-full bg-[#7A2E2E] text-[#F6F1E8] px-8 py-4 rounded-lg hover:bg-[#5C2121] transition-colors'>
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h2 className='text-2xl text-[#2B2B2B] mb-8' style={{fontFamily:"Playfair , inter"}}>
                        Contact Information
                        </h2>

                        <div className='space-y-4 mb-12'>
                            <div className='flex gap-4'>
                                <div className='w-12 h-12 bg-[#7A2E2E] rounded-full flex items-center justify-center shrink-0'>
                                    <Mail className='w-6 h-6 text-[#F6F1E8]'/>
                                </div>
                                <div>
                                    <h2 className='text-lg mb-1 text-[#2B2B2B]'>Email</h2>
                                    <a href='mailto:hello@gauragamrita.com' className='text-[#5C6B3C] hover:underline'>
                                    hello@gauragamrita.com
                                    </a>
                                </div>
                            </div>

                            <div className='flex gap-4'>
                                <div className='w-12 h-12 bg-[#7A2E2E] rounded-full flex items-center justify-center shrink-0'>
                                    <Mail className='w-6 h-6 text-[#F6F1E8]'/>
                                </div>
                                <div>
                                    <h2 className='text-lg mb-1 text-[#2B2B2B]'>Phone</h2>
                                    <a href='tel:+919876543210' className='text-[#5C6B3C] hover:underline'>
                                    +91 9876543210
                                    </a>
                                </div>
                            </div>

                            <div className='flex gap-4'>
                                <div className='w-12 h-12 bg-[#7A2E2E] rounded-full flex items-center justify-center shrink-0'>
                                    <Mail className='w-6 h-6 text-[#F6F1E8]'/>
                                </div>
                                <div>
                                    <h2 className='text-lg mb-1 text-[#2B2B2B]'>Address</h2>
                                    <p>
                                        123 Organic Lane <br />
                                        Mumbai, Maharashtra <br />
                                        India
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-[#E8E1D6] rounded-lg p-8'>
                            <h3 className='text-xl text-[#2B2B2B] mb-4' style={{fontFamily:"Playfair , inter"}}>
                                Business Hours
                            </h3>
                            <div className='flex justify-between'>
                                <span>Monday - Friday</span>
                                <span>9:00 AM - 6:00 PM</span>
                            </div>
                            <div className='flex justify-between'>
                                <span>Saturday</span>
                                <span>10:00 AM - 4:00 PM</span>
                            </div>
                            <div className='flex justify-between'>
                                <span>Sunday</span>
                                <span>Closed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactPage
