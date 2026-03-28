import axios from "axios";

//backend url
const BASE_URL = "http://localhost:5000";

export const getProducts = async () => {
    try{
        const response = await axios.get(`${BASE_URL}/api/products`);
        return response.data;
    }catch(error) {
        console.error("Error fetching products" , error);
        return [];
    }
};