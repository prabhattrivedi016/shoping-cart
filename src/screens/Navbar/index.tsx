import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../Home";
import ProductPage from "../Products";
import ProductDetails from "../ProductDetails";
import Header from "./components/Header";

const Navbar = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
};

export default Navbar;
