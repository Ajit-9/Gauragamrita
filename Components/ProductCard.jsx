import { useCart } from "../Ui/CartContext";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
const ProductCard = ({ product }) => {
const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      id: `${product._id}-${product.sizes?.[0] || "default"}`,
      name: product.name,
      price: product.price,
      size: product.sizes?.[0] || "default",
      image: product.image,
      category: product.category,
    });
  };

  return (
    <div>
      <Link to={`/product/${product._id}`} className='group block'>
        <div className='bg-[#E8E1D6] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
          
          <div className='aspect-square overflow-hidden'>
            <img 
              src={product.image}
              alt={product.name}
              className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
            />
          </div>

          <div className='p-5'>
            <span className='text-xs text-[#5C6B3C] bg-[#5C6B3C]/10 px-3 py-1 rounded-full'>
              {product.category}
            </span>

            <h3 className='text-[#2B2B2B] mb-2'>
              {product.name}
            </h3>

            <p className='text-sm text-[#6B6B6B] mb-3'>
              {product.sizes?.[0] || "Standard"}
            </p>

            <div className='flex items-center justify-between'>
              <span className='text-lg text-[#7A2E2E]'>
                &#8377;{product.price}
              </span>

              <button
                onClick={handleAddToCart}
                className='bg-[#7A2E2E] text-[#F6F1E8] px-4 py-2 rounded-lg hover:bg-[#5C2121] flex items-center gap-2'>
                
                <ShoppingCart className='w-4 h-4'/>
                Add
              </button>

            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;