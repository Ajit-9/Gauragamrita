import { useState } from 'react'
import { CartProvider } from "./Ui/CartContext";
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
function App() {
  const [count, setCount] = useState(0)

  return (
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
  )
}

export default App
