import Header from "../components/header";
import PlantCard from "../components/plantCard";
import { plants } from "../data/plants";
import "./ProductsPage.css";

export default function ProductsPage() {
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <>
      <Header />
      {categories.map(cat => (
        <section key={cat}>
          <h2>{cat}</h2>
          <div className="products-grid">
            {plants.filter(p => p.category === cat).map(p => (
              <PlantCard key={p.id} plant={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
