import React from 'react'
import { CartProvider } from "../Ui/CartContext";
import Hero from '../Components/Hero'
import FeatureSection from '../Components/FeatureSection'
import BestSeller from '../Components/BestSeller'
import WhyChooseUs from '../Components/WhyChooseUs'
import Testimonial from '../Components/Testimonial'
import Footer from '../Components/Footer'
import FeatureSection2 from '../Components/FeatureSection2'
import Header from '../Components/Header'

const HomePage = () => {
  return (
    <CartProvider>
        {/* <Header /> */}
        <Hero />
        <FeatureSection />
        <BestSeller />
        <FeatureSection2 />
        <WhyChooseUs />
        <Testimonial />
        {/* <Footer /> */}
      </CartProvider>
  )
}

export default HomePage
