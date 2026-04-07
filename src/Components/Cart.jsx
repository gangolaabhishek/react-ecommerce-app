
function Cart({ cart, removeFromCart }) {
    return (
        <div className="cart">
            <h2>Cart ({cart.length})</h2>

            {cart.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                cart.map((item, index) => (
                    <div key={item.id + "-" + index}>
                        {item.name}
                        <button onClick={() => removeFromCart(index)}>
                            Remove
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Cart;