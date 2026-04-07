import { useState } from "react";
import Cart from "./Components/Cart";
import ProductList from "./Components/ProductList";
import "./App.css";


function App() {

  const [search, setSearch] = useState("");

  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 50000, stock:5 },
    { id: 2, name: "Phone", price: 20000, stock: 0 },
    { id: 3, name: "Headphones", price: 2000 , stock: 7}
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="app">

      <input  className="search" type="text" placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <ProductList products={filteredProducts} addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  )
}

export default App;