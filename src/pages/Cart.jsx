import axios from "axios";

function Cart({ cart, setCart }) {

  const increaseQty = (index) => {
    const newCart = [...cart];
    newCart[index].qty += 1;
    setCart(newCart);
  };

  const decreaseQty = (index) => {
    const newCart = [...cart];
    if (newCart[index].qty > 1) {
      newCart[index].qty -= 1;
      setCart(newCart);
    }
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((item, i) => i !== index);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const checkout = async () => {

  const user = JSON.parse(localStorage.getItem("user"));

  await axios.post("http://localhost:5000/api/orders/create", {
    userId: user._id,
    items: cart,
    total: totalPrice
  });

  alert("Order placed successfully");

  setCart([]);
};

  return (
    <div>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((p) => (
          <div key={p._id} style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            borderBottom: "1px solid #ccc",
            padding: "15px"
          }}>
            <img
              src={p.image}
              alt={p.name}
              style={{ width: "100px" }}
            />
            <div>
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              <button onClick={() => decreaseQty(p._id)}>-</button>
              <span>{p.qty}</span>
              <button onClick={() => increaseQty(p._id)}>+</button>
              <button onClick={() => removeFromCart(p._id)}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}
      <h2>Total: ₹{totalPrice}</h2>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}

export default Cart;