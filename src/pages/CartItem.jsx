import Header from "../components/header";
import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, remove } from "../features/cart/CartSlice";
import { Link } from "react-router-dom";
import "./CartPage.css";

export default function CartPage() {
  const { items, totalQuantity, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <div className="cart-page">
        <h2>Total Plants: {totalQuantity}</h2>
        <h2>Total Price: ${totalPrice}</h2>

        {Object.values(items).map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <div className="cart-buttons">
                <button onClick={() => dispatch(increase(item.id))}>+</button>
                <button onClick={() => dispatch(decrease(item.id))}>-</button>
                <button onClick={() => dispatch(remove(item.id))}>Delete</button>
              </div>
            </div>
          </div>
        ))}

        <button onClick={() => alert("Coming Soon")}>Checkout</button>
        <Link to="/products">
          <button>Continue Shopping</button>
        </Link>
      </div>
    </>
  );
}
