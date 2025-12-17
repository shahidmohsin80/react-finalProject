import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <h1>GreenLeaf Nursery</h1>
      <p>Your trusted destination for healthy, beautiful houseplants.</p>
      <Link to="/products">
        <button className="get-started">Get Started</button>
      </Link>
    </div>
  );
}
