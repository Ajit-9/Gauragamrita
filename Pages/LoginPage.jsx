import { Eye, EyeOff, Leaf, Mail , Lock } from 'lucide-react';
import React, { useState } from 'react'
import { Link , useNavigate } from 'react-router-dom'

const LoginPage = () => {
    const navigate = useNavigate();
    const [showPassword , setShowPassword] = useState(false);
    const [formData , setFormData] = useState({
        name: "",
        email: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try{
            const res = await fetch("http://localhost:5000/api/auth/login" ,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if(!res.ok) {
                alert(data.message || "Login failed")
                return;
            }

            localStorage.setItem("token" , data.token);

            localStorage.setItem("user" , JSON.stringify(data.user));

            navigate("/");

        } catch(error) {
            console.error(error);
            alert("Server error");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
  return (
    <div className='min-h-screen bg-[#F6F1E8] flex items-center justify-center px-4 xm:px-6 lg:px-8 py-8  sm:py-12'>
        <div className='w-full max-w-300 bg-white rounded-2xl shadow-xl overflow-hidden'>
            <div className='grid grid-cols-1 lg:grid-cols-2 font-[Playfair_Display]'>
                {/* Left Side (Hidden on mobile) */}

                <div className='flex relative bg-[#7A2E2E] p-8 sm:p-12 flex-col justify-center min-h-50 lh:min-h-0'>
                    <div className='absolute inset-0 opacity-10'>
                        <img src="https://images.unsplash.com/photo-1763639866848-fb62d2bff215?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwbmF0dXJhbCUyMGhlcmJzJTIwcGxhbnRzfGVufDF8fHx8MTc3NDQ4OTU5Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt='Spices'
                            className='w-full h-full object-cover'
                        />
                    </div>

                    <div className='relative z-50'>
                        <div className='flex items-center gap-3 mb-6 sm:mb-8'>
                            <div className='w-10 h-10 sm:w-12 sm:h-12 bg-[#5C6B3C] rounded-full flex items-center justify-center'>
                                <Leaf className='text-white' size={20}/>
                            </div>
                            <h2 className='text-2xl sm:text-3xl text-white '>
                                Gauragamrita
                            </h2>
                        </div>

                        <h3 className='text-3xl sm:text-4xl text-white mb-4  '>
                            Welcome Back
                        </h3>

                        <p className='text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8'>
                            Sign in to access your account and continue your journey towards natural, healthy living.
                        </p>

                        <div className='space-y-3 sm:space-y-4'>
                            {[
                                "Pure & Organic Products",
                                "Traditional Methods",
                                "Trusted Quality",
                            ].map((item, i) => (
                                <div key={i} className='flex items-center gap-3 text-white/80 text-sm sm:text-base'>
                                    <div className='w-2 h-2 bg-[#5C6B3C] rounded-full shrink-0'></div>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side */}

                <div className='flex flex-col justify-center p-6 sm:p-8 lg:p-12'>

                    <div className='mb-6 sm:mb-8'>
                        <h3 className='text-2xl sm:text-3xl text-[#2B2B2B] mb-2  '>
                            Sign In
                        </h3>
                        <p className='text-[#2B2B2B]/70 text-sm sm:text-base'>
                        Enter your credential to access your account
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-5 sm:space-y-6'>
                            {/* Email */}
                            <div>
                                <label className='block text-sm font-medium mb-2 text-[#2B2B2B]'> 
                                    Email Address
                                </label>

                                <div className='relative'>
                                    <Mail className='absolute left-4 top-1/2 -translate-y-1/2 text-[#7A2E2E]' size={20}/>

                                    <input 
                                        type='email'
                                        id='email'
                                        name='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder='your.email@example.com'
                                        className='w-full pl-12 py-3 pr-4 sm:py-3 text-sm sm:text-base bg-[#F6F1E8] border border-[#E8E1D6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A2E2E] focus:border-transparent transition-all'
                                    />
                                </div>
                            </div>

                            {/* Password */}

                            <div>
                                <label className='block text-sm mb-2 font-medium text-[#2B2B2B]'> 
                                    Password
                                </label>

                                <div className='relative'>
                                    <Mail className='absolute left-4 top-1/2 -translate-y-1/2 text-[#7A2E2E]' size={20}/>

                                    <input 
                                        type={showPassword ? "text" : "password"}
                                        name='password'
                                        id='password'
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        placeholder='********'
                                        className='w-full pl-12 py-3 pr-4 sm:py-3 text-sm sm:text-base bg-[#F6F1E8] border border-[#E8E1D6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A2E2E] focus:border-transparent transition-all'
                                    />

                                    <button
                                        type='button'
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-[#2B2B2B]/50 hover:text-[#7A2E2E] transition-colors'>
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Options */}

                            <div className='flex justify-between items-center text-sm'>
                                <label className='flex items-center gap-2 cursor-pointer'>
                                    <input 
                                        type="checkbox"
                                        className='w-4 h-4 rounded border-[#E8E1D6] text-[#7A2E2E] focus:ring-[#7A2E2E]'
                                    />
                                    <span className='text-sm text-[#2B2B2B]'>Remember me</span>
                                </label>

                                <a href='#' className='text-[#7A2E2E] hover:underline hover:text-[#5C2020] transition-colors'>
                                    Forgot Password?
                                </a>
                            </div>

                            {/* Button */}
                            <button
                            type='submit'
                            className='w-full bg-[#7A2E2E] text-white py-3 rounded-lg hover:bg-[#5C2020] transition-colors font-medium'>
                                Sign In
                            </button>

                            {/* Register Link */}
                            <p className="text-center text-[#2B2B2B] text-sm sm:text-base">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-[#7A2E2E] hover:text-[#5C2020] font-medium transition-colors">
                                    Create Account
                                </Link>
                            </p>
                    </form>

                    <div className="relative my-6 sm:my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[#E8E1D6]"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-[#2B2B2B]/70">Or continue with</span>
                        </div>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <button className="flex items-center justify-center gap-2 py-2.5 sm:py-3 border border-[#E8E1D6] rounded-lg hover:bg-[#F6F1E8] transition-colors">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span className="text-sm text-[#2B2B2B]">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 py-2.5 sm:py-3 border border-[#E8E1D6] rounded-lg hover:bg-[#F6F1E8] transition-colors">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="#1877F2" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        <span className="text-sm sm:text-sm text-[#2B2B2B]">Facebook</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LoginPage
