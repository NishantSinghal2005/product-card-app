import ProductCard from "./productcard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <ProductCard name="Wireless Headphones" price="12999" inStock />
      <ProductCard name="Mechanical Keyboard" price="8999" inStock={false} />
      <ProductCard name="Smart Watch" price="19999" inStock />
    </div>
  );
}

export default App;