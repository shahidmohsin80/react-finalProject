import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../features/cart/CartSlice";
import "./PlantCard.css";

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const inCart = useSelector(state => state.cart.items[plant.id]);

  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price}</p>
      <button
        disabled={inCart}
        onClick={() => dispatch(addItem(plant))}
      >
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
