import { createBrowserRouter } from "react-router-dom";
import HomePage from './Pages/HomePage';
import ShopPage from './Pages/ShopPage';
import RootLayout from './Pages/RootLayout';
import AboutPage from './Pages/AboutPage';
import ContactPage from './Pages/ContactPage';  
import CartPage from './Pages/CartPage';
import CheckoutPage from './Pages/CheckoutPage';
import ProductDetailPage from "./Pages/ProductDetailPage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage"
export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children:[
            {index: true, element: <HomePage />},
            {path: "shop", element: <ShopPage />},
            {path: "about", element: <AboutPage />},
            {path: "contact", element: <ContactPage />},
            {path: "cart", element: <CartPage />},
            {path: "checkout", element: <CheckoutPage />},
            {path: "product/:id", element: <ProductDetailPage />},
            {path: "login", element: <LoginPage />},
            {path: "register", element: <RegisterPage />}
        ],
    },
]);