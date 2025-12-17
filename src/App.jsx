import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingList";
import ProductsPage from "./pages/ProductsList";
import CartPage from "./pages/CartItem";
import AboutUs from "./pages/aboutUs"; 

export default function App() {
  const handleGetStarted = () => {
    // Add your logic here
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </BrowserRouter>
  );
}
