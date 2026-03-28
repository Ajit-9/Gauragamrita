import mongoose from "mongoose";

const productSchema = mongoose.Schema(
    {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: String,
    type: String,
    price: Number,
    sizes: [String],
    defaultSize: String,
    image: String, 
    rating: Number,
    description: String,
    origin: String,
    extractionMethod: String,
    usage: String,
    hasRefill: Boolean,
    }
);
export default mongoose.model("Product" , productSchema);
