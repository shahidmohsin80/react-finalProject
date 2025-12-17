import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Header.css";

export default function Header() {
  const total = useSelector(state => state.cart.totalQuantity);

  return (
    <header className="header">
      <Link to="/products" className="nav-link">Products</Link>
      <Link to="/cart" className="nav-link">Cart ({total})</Link>
    </header>
  );
}
