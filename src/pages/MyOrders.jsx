import { useEffect, useState } from "react";
import axios from "axios";

function MyOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));

    axios.get(`http://localhost:5000/api/orders/user/${user._id}`)
      .then(res => setOrders(res.data));

  }, []);

  return (
    <div>
      <h1>My Orders</h1>

      {orders.map((order, index) => (
        <div key={index} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>

          <h3>Total: ₹{order.total}</h3>

          {order.items.map((item, i) => (
            <p key={i}>
              {item.name} x {item.qty}
            </p>
          ))}

        </div>
      ))}

    </div>
  );
}

export default MyOrders;