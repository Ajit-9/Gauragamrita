import { Eye, EyeIcon, EyeOff, Leaf, Lock, Mail, Phone, User } from 'lucide-react';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const RegisterPage = () => {

    const  navigate = useNavigate();
    const [showPassword , setShowPassword] = useState(false);
    const [showConfirmPasssword , setShowConfirmPassword] = useState(false);
    const [formData , setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(formData.password !== formData.confirmPassword){
            alert("Password do not matched!");
            return;
        }
        if(!formData.agreeToTerms){
            alert("Please agree to the terms and conditions")
            return;
        }
        
        try {
            const res = await fetch("http://localhost:5000/api/auth/register" , {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password,
                }),
            });

            const data = res.json();

            if(!res.ok) {
                alert( data.message );
                return;
            }   

            alert("Registration Successful!");

            navigate("/login");

        } catch(error) {
            console.log(error);
            alert("Server error");
        }
    };

    const handleChange = (e) =>{
        const {name , value , type , checked} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };
  return (
    <div className='min-h-screen bg-[#F6F1E8] py-8 sm:py-12'>
        <div className='max-w-300 mx-auto px-4 md:px-6 lg:px-8'>
            <div className='bg-white rounded-2xl shadow-xl overflow-hidden'>
                <div className='grid grid-cols-1 lg:grid-cols-2'>

                    {/*Right Side- Image and Branding */}
                    <div className='relative bg-[#5C6B3C] p-8 sm:p-12 flex flex-col justify-center order-2 lg:order-1 min-h-50 lg:min-h-0'>
                        <div className='absolute inset-0 opacity-10'>
                            <img 
                                src='https://images.unsplash.com/photo-1628615617720-6f5316150c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaW5ncmVkaWVudHMlMjBraXRjaGVuJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NDQ4OTU5Nnww&ixlib=rb-4.1.0&q=80&w=1080'
                                alt='Natural Ingredients'
                                className='w-full h-full object-cover'
                            />
                        </div>

                        <div className='relative z-10'>
                            <div className='flex items-center gap-3 mb-6 sm:mb-8'>
                                <div className='w-10 h-10 sm:w-12 sm:h-12 bg-[#7A2E2E] rounded-full flex items-center justify-center'>
                                    <Leaf className='text-white' size={20}/>
                                </div>
                                <h2 className='text-2xl sm:text-3xl text-white'>
                                Gauragamrita
                                </h2>
                            </div>

                            <h3 className='text-3xl sm:text-4xl text-white sm:mb-4 mb-3'>
                                Join Our Community
                            </h3>

                            <p className='text-white/90 leading-relaxed text-base sm:text-lg mb-6 sm:mb-8'>
                                Create your account and discover the finest traditional kitchen essentials crafted with care.
                            </p>

                            <div className='space-y-4'>
                                <div className='bg-white/10 background-blur-sm rounded-lg p-3 sm:p-4'>
                                    <h4 className='text-white font-semibold mb-2 text-sm sm:text-base'>
                                        Member Benefits
                                    </h4>
                                    
                                    <div className='space-y-2 text-white/80 text-xs sm:text-sm'>
                                    {[
                                        "Exclusive access to new products",
                                        "Special discounts and offers",
                                        "Track your orders easily",
                                        "Join our loyality program",
                                    ].map((item,i)=>(
                                        <div key={i} className='flex items-center gap-2'>
                                            <div className='w-1.5 h-1.5 bg-white rounded-full shrink-0'></div>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                    </div>


                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Left Side- Register Form*/}
                    <div className='p-6 sm:p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2'>
                        <div className='mb-6 sm:mb-8'>
                            <h3 className='text-2xl sm:text-3xl text-[#2B2B2B] mb-2'>
                                Create Account
                            </h3>
                            <p className='text-[#2B2B2B]/70 text-sm sm:text-base'>
                                Fill in your details to get started 
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-4 sm:space-y-5'>
                            <InputField icon={ <User size={20}/>} name='name' placeholder="Full Name" value={formData.name} onChange={handleChange}/>
                            <InputField icon={ <Mail size={20}/>} name='email' placeholder="Email" type="email" value={formData.email} onChange={handleChange}/>
                            <InputField icon={ <Phone size={20}/>} name='phone' placeholder="Phone Number" value={formData.phone} onChange={handleChange}/>  

                            {/* Password */}
                            <PasswordField 
                                label="Password"
                                value={formData.password}
                                name="password"
                                show={showPassword}
                                toggle={() => setShowConfirmPassword(!showPassword)}
                                onChange={handleChange}
                            />

                            {/* Confirm Password */}
                            <PasswordField 
                                label="Confirm Password"
                                value={formData.confirmPassword}
                                name="confirmPassword"
                                show={showConfirmPasssword}
                                toggle={() => setShowConfirmPassword(!showConfirmPasssword)}
                                onChange={handleChange}
                            />

                            {/* Terms nad Condition */}
                            <label className='flex items-start gap-3 cursor-pointer'>
                                <input 
                                    type='checkbox'
                                    name='agreeToTerms'
                                    checked={formData.agreeToTerms}
                                    onChange={handleChange}
                                    className='w-4 h-4 mt-1 rounded border-[#E8E1D6] text-[#5C6B3C] focus:ring-[#5C6B3C]'
                                />
                                <span className='text-xs sm:text-sm text-[#2B2B2B]'>
                                I agree to the {' '}
                                <a href='#' className='text-[#5C6B3C] hover:text-[#4A5530] underline'>
                                    Terms and Condition
                                </a>{' '}
                                and{' '}
                                <a href='#' className='text-[#5C6B3C] hover:text-[#4A5530] underline'>
                                    Privacy Policy
                                </a>
                                </span>
                            </label>


                            {/* Submit Button */}
                            <button
                                type='submit'
                                className='w-full bg-[#5C6B3C] text-white py-3 rounded-lg hover:bg-[#4A5530] transition-colors font-medium'
                                onClick={handleSubmit}>
                                Create Account
                            </button>

                            {/* Login Link */}
                            <p className='text-center text-[#2B2B2B] text-sm sm:text-base'>
                                Already have an account?{' '}
                                <Link to="/login" className='text-[#5C6B3C] hover:text-[#4A5530] fonr-medium transition-colors'> 
                                    Sign In
                                </Link>
                            </p>
                        </form>

                        <div className='relative my-5 sm:my-6'>
                            <div className='absolute inset-0 flex items-center'>
                                <div className='w-full border-t border-[#E8E1D6]'></div>
                            </div>
                            <div className='relative flex justify-center text-sm'>
                                <span className='px-4 bg-white text-[#2B2B2B]/70'>or Sign up with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            <button className="flex items-center justify-center gap-2 py-2.5 sm:py-3 border border-[#E8E1D6] rounded-lg hover:bg-[#F6F1E8] transition-colors">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            <span className="text-xs sm:text-sm text-[#2B2B2B]">Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 py-2.5 sm:py-3 border border-[#E8E1D6] rounded-lg hover:bg-[#F6F1E8] transition-colors">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="#1877F2" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                            <span className="text-xs sm:text-sm text-[#2B2B2B]">Facebook</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

function InputField({ icon , name , value , onChange , placeholder , type="text"}) {
    return(
        <div className='relative'>
            <div className='absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B3C]'>
                {icon}
            </div>
            <input 
                type={type}
                name={name}
                value={value || ""}
                onChange={onChange}
                required
                placeholder={placeholder}
                className='w-full pl-12 pr-4 py-3 bg-[#F6F1E8] border border-[#E8E1D6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5C6B3C] focus:border-transparent transition-all text-sm sm:text-base'
            />
        </div>
    );
}

function PasswordField ({ label , value , name , show , toggle , onChange}) {
    return(
        <div>
            <label className='text-sm'>{label}</label>
            <div className='relative mt-1'>
                <Lock className='absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B3C]' size={20}/>

                <input 
                    type={show ? "text" : "password"}
                    name={name}
                    value={value}
                    onChange={onChange}
                    required
                    className='w-full pl-12 pr-4 py-3 bg-[#F6F1E8] border border-[#E8E1D6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5C6B3C] focus:border-transparent transition-all text-sm sm:text-base'
                />

                <button
                    type="button"
                    onClick={toggle}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-[#2B2B2B]/50 hover:text-[#5C6B3C] transition-colors'>
                    {show ? <EyeOff size={20}/> : <Eye size={20}/>}
                </button>
            </div>
        </div>
    )
}

export default RegisterPage
