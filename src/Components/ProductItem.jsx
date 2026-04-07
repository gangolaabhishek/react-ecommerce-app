function ProductItem({ product, addToCart }) {

    
    return (
        <div className="product-card">
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <p>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>
            <button onClick={() => addToCart(product)} disabled={product.stock === 0}>
                Add to Cart
            </button>
        </div>
    )
}

export default ProductItem;