import express from "express";

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../Controller/productController.js';

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(createProduct);

router.route("/:id")
.get(getProductById)   
.put(updateProduct)
.delete(deleteProduct);

export default router;