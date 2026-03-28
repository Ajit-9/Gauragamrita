import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api';
import * as Slider from "@radix-ui/react-slider";   
import ProductCard from '../Components/ProductCard';
import { SlidersHorizontal , X } from 'lucide-react';

const ShopPage = () => {

     const [products , setProducts] = useState([]);

    useEffect( () => {
        const fetchProducts = async () => {
            const data = await getProducts();
            setProducts(data);
        }
        fetchProducts();
    },[]);

    const [searchParams , setSearchParams] = useSearchParams();
    const [selectedCategory , setSelectedCategory] = useState(
        searchParams.get("category") || "All"
    )
    const [selectedSubCategory , setSelectedSubCategory] = useState("All");
    const [priceRange , setPriceRange] = useState([0,700]);
    const [selectedSize , setSelectedSize] = useState("All");
    const [filtersOpen , setFiltersOpen] = useState(false);

    useEffect(()=>{
        const category = searchParams.get("category");
        if(category){
            setSelectedCategory(category);
        }
    },[searchParams]);

    const filteredProducts = products.filter((product)=>{
        if(selectedCategory !== "All" && product.category !== selectedCategory)
            return false;
            if(selectedSubCategory !== "All" && product.type !== selectedSubCategory){
                return false;
            }        
            if(selectedSize !== "All" && !product.sizes.includes(selectedSize)){
                return false;
            }
            if(product.price < priceRange[0] || product.price > priceRange[1]){
                return false;
            }
            return true;
    });

    const handleCategoryChange = (category)=>{
        setSelectedCategory(category);

        if(category === "All"){
            searchParams.delete("category");
        }
        else{
            searchParams.set("category", category);
        }

        setSearchParams(searchParams);
    };

    if (products.length === 0) {
    return <div className="text-center py-20">Loading products...</div>;
    }

  return (
    <div className='py-8 bg-[#F6F1E8] md:py-12'>
        <div className='max-w-360 mx-auto px-4 md:px-6 lg:px-8'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl text-[#7A2E2E] mb-8 md:mb-12'
            style={{fontFamily:"Playfair_Display , inter"}}>
                Shop Our Collection
            </h1>
            <button
            onClick={()=>setFiltersOpen(!filtersOpen)}
                className='lg:hidden flex items-center gap-2 px-4 py-2 border border-[#2B2B2B]/20 rounded-lg text-[#2B2B2B] hover:bg-[#E8E1D6] transition-colors'
            >
                <SlidersHorizontal className='w-4 h-4'/>
                Filters
            </button>
            <div className='grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 md:gap-12'>
                {/* Filter Sidebar */}
                <div className={`fixed lg:static inset-0 z-50 bg-white lg:bg-transparent
                ${filtersOpen ? 'block' : 'hidden lg:block'}
                overflow-y-auto lg:overflow-visible `}>
                <div className='lg:sticky lg:top-24 p-4 lg:p-0 space-y-6 md:space-y-8'>
                        {/* Mobile Close Button */}
                        <div className='lg:hidden flex items-center justify-between mb-4'>
                            <h2 className='text-xl text-[#7A2E2E]' style={{fontFamily:"Playfair , inter"}}>
                                Filters
                            </h2>
                            <button
                            onClick={()=>setFiltersOpen(false)}
                            className='text-[#2B2B2B] hover:text-[#7A2E2E]'>
                                <X className='w-6 h-6'/>
                            </button>
                        </div>
                    {/* Category Filter */}
                    <div>   
                    <h3 className='text-[#2B2B2B] mb-3 md:mb-4'
                    style={{fontFamily: "Playfair_Display , inter"}}>
                        Category
                    </h3>
                    <div className='space-y-2'>
                        {["All" , "oils" , "honey" , "spices"].map((category)=>(
                            <label
                            key={category} className="flex items-center cursor-pointer gap-2"
                            >
                                <input 
                                    type='radio'
                                    name='category'
                                    checked={selectedCategory === category}
                                    onChange={()=>handleCategoryChange(category)}
                                    className='w-4 h-4 accent-[#7A2E2E]'
                                />
                                <span classname='text-[#2B2B2B] text-sm md:text-base'>{category}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Oil Category filter */}
                {selectedCategory === "oils" &&(
                    <div>
                        <h3 className='text-[#2B2B2B] mb-3 md:mb-4'
                        style={{fontFamily: "Playfair_Display , inter"}}>
                            Oil Type
                        </h3>
                        <div className='space-y-2'>
                            {["All" , "Cold Pressed" , "Wood Pressed"].map((type)=>(
                            <label
                            key={type} className="flex items-center cursor-pointer gap-2"
                            >
                                <input 
                                    type='radio'
                                    name='subcategory'
                                    checked={selectedSubCategory === type}
                                    onChange={()=>setSelectedSubCategory(type)}
                                    className='w-4 h-4 accent-[#7A2E2E]'
                                />
                                <span classname='text-[#2B2B2B] text-sm md:text-base'>{type}</span>
                            </label>
                            ))}

                        </div>
                    </div>
                )}

                {/* Size Filter */}
                <div>
                    <h3 className='text-[#2B2B2B] mb-3 md:mb-4'
                    style={{fontFamily: "Playfair_Display , inter"}}>
                        Size
                    </h3>
                    <div className='space-y-2'>
                        {["All" , "100gm" , "200ml" , "250ml" , "300ml" , "500ml" , "1L"].map((size)=>(
                            <label
                            key={size} className="flex items-center cursor-pointer gap-2"
                            >
                                <input 
                                    type='radio'
                                    name='size'
                                    checked={selectedSize === size}
                                    onChange={()=>setSelectedSize(size)}
                                    className='w-4 h-4 accent-[#7A2E2E]'
                                />
                                <span className='text-[#2B2B2B] text-sm md:text-base'>{size}</span>
                            </label>
                        ))}
                    </div>
                </div>
                {/* Price Range Filter*/}
                <div>
                    <h3 className='text-[#2B2B2B] mb-3 md:mb-4'
                    style={{fontFamily:"Playfair_Display , inter"}}>
                        Price Range
                    </h3>

                    <Slider.Root
                        value={priceRange}
                        onValueChange={setPriceRange}
                        min={0}
                        max={500}
                        step={10}
                        className='mb-4'>
                        <Slider.Track className='bg-gray-200 h-2 relative rounded'>
                            <Slider.Range className='absolute bg-[#7A2E2E] h-full rounded'/>
                        </Slider.Track>

                        {priceRange.map((_,i)=>(
                            <Slider.Thumb 
                                key={i}
                                className='block b-4 h-4 bg-[#7A2E2E] rounded-full'
                            />
                        ))}
                    </Slider.Root>

                    <div className='flex justify-between text-sm text-[#6B6B6B]'>
                        <span>&#8377;{priceRange[0]}</span>
                        <span>&#8377;{priceRange[1]}</span>
                    </div>     
                </div>

                    {/* Mobile Apply Button */}
                    <button
                        onClick={() => setFiltersOpen(false)}
                        className="lg:hidden w-full bg-[#7A2E2E] text-[#F6F1E8] py-3 rounded-lg hover:bg-[#5C2121] transition-colors"
                    >
                        Apply Filters
                    </button>
                    </div>
                </div>

                {/* Product Grid */}
                <div>
                    <div className='mb-4 md:mb-6 text-sm md:text-base text-[#6B6B6B]'>
                        Showing {filteredProducts.length} product
                        {filteredProducts.length !==1 ? "s" : ""}
                    </div>

                    <div className='grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
                        {filteredProducts.map((product)=>(
                            <ProductCard key={product._id} product={product} />
                       ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className='text-center py-12 md:py-16'>
                            <p className='text-[#6B6B6B] text-base md:text-lg'>
                                No products found matching your filters.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>    
  )
}

export default ShopPage
