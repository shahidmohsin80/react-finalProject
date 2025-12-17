import Header from "../components/header";
import "./aboutPages.css";

function aboutPages() {
  return (
    <>
      <Header />
      <div className="about-container">
        <h1>About GreenLeaf Nursery</h1>

        <p>
          GreenLeaf Nursery is a modern online plant store dedicated to providing
          healthy, affordable, and beautiful houseplants. Our goal is to make
          plant shopping simple and enjoyable for everyone.
        </p>

        <p>
          We carefully select each plant to ensure quality and freshness.
          Whether you are a beginner or an experienced plant lover, GreenLeaf
          Nursery has something for you.
        </p>

        <p>
          This project is built using React and Redux to demonstrate modern
          frontend development practices.
        </p>
      </div>
    </>
  );
}

export default aboutPages;
