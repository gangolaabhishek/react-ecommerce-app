import ProductItem from "./ProductItem";

function ProductList({ products, addToCart }) {

  return (
    <div>
        <h1>Products</h1>
    <div className="product-list">
    
      {products.map(product => (
        <ProductItem 
          key={product.id} 
          product={product} 
          addToCart={addToCart} 
        />
      ))}
    </div>
    </div>
  );
}

export default ProductList;