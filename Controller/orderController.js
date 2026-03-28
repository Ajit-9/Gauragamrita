import Order from '../models/Order.js';

export const createOrder = async (req , res) => {
    try{
        const {items , totalAmount , shippingAddress } = req.body;

        if(!items  || items.length === 0){
            return res.status(400).json({message : "No item in order"});
        }

        const order = new Order ({
            items,
            totalAmount,
            shippingAddress,
        });

        const savedOrder = await order.save();

        console.log("Order Saved:", savedOrder);

        res.status(201).json(savedOrder);
    }catch(error){
        res.status(500).json({ message : "Error creating order " , error});
    }
};


export const getOrder = async (req , res) => {
    try{
        const orders = await Order.find().sort({createdAt: -1});
        res.status(200).json(orders);
    } catch (error){
        return res.status(500).json({ message : "Error fetching orders" , error});
    }
}