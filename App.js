import React, { useState } from "react";

function App() {
  const [cart, setCart] = useState([
    { id: 1, name: "Smartphone", price: 299.99, quantity: 1 },
    { id: 2, name: "Tablet", price: 449.99, quantity: 2 },
    { id: 3, name: "Smartwatch", price: 199.99, quantity: 1 },
  ]);

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center">Cart</h1>

      <table className="table mt-4">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQty(item.id, Number(e.target.value))
                  }
                  className="form-control"
                />
              </td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="text-end">Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default App;