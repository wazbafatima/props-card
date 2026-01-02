// App.jsx
import Product from "./components/Product";
import "./App.css";

function App() {
  const products = [
  {
    title: "Janan",
    price: 50,
    image:"/janan.jpg",
    // color: "#ef4444",
    color:"#facc15",
  },
  {
    title: "Zarar",
    price: 90,
    image:"/zarar.jpg",
    color:"#facc15",
  },
  {
    title: "Signature",
    price: 25,
    image:"/signature.jpg",
    // color: "#3b82f6",
    color:"#facc15",
  },
  {
    title: "Haider",
    price: 15,
    image:"/haider.jpg",
    // color: "#ec4899",
    color:"#facc15",
  },
  {
    title: "Jalal",
    price: 70,
    image:"/jalal.jpg",
    // color: "#22c55e",
    color:"#facc15",
  },
  {
    title: "Kingdom",
    price: 45,
    image:"/kingdom.jpg",
    // color: "#0ea5e9",
    color:"#facc15",
  },
];


  return (
    <div className="products-container">
      <div className="products-grid">
        {products.map((item, index) => (
          <Product key={index} {...item} />
        ))}
      </div>
    </div>
  );
}

export default App;





