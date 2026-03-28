import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        items:[
            {
                productId: {
                    type: String,//mongoose.Schema.Types.ObjectId,//
                    ref: "Product",
                    required: true,
                },
                name: String,
                price: Number,
                quantity: Number,
            }
        ],
        totalAmount: {
            type: Number,
            required: true,
        },
        shippingAddress: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["Processing" , "Shipped" , "Delivered"],
            default: "Processing",
        },
    },
    {timestamps: true}
);

export default mongoose.model("Order",orderSchema);