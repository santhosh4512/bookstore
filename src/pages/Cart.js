import React, { useState } from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  const [userName, setUserName] = useState("");
  const [address, setAddress] = useState("");

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    const orderData = { userName, address, items: cartItems };
    fetch("http://localhost:8080/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData)
    })
    .then(res => res.json())
    .then(() => {
      alert("Order confirmed!");
      cartItems.forEach(book => {
        fetch(`http://localhost:8080/api/books/${book.id}/hide`, { method:"PUT" });
      });
      window.location.reload();
    })
    .catch(err => console.error(err));
  };

  return (
    <div style={{padding:"20px"}}>
      <h1>Shopping Cart</h1>
      {cartItems.length === 0 ? <p>No items in cart</p> :
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{margin:"10px 0"}}>
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total}</h3>
          <div>
            <input type="text" placeholder="Your Name" value={userName} onChange={e => setUserName(e.target.value)} />
            <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
            <button onClick={handleCheckout}>Confirm Purchase</button>
          </div>
        </>
      }
    </div>
  );
};

export default Cart;
