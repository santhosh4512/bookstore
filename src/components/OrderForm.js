import { useState } from "react";

function OrderForm({ book, onOrder }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);

  const totalPrice = book.price * quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    onOrder({
      bookId: book.id,
      userName: name,
      email,
      address,
      quantity,
      totalPrice,
      status: "Pending"
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Order "{book.title}"</h3>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
      <input type="number" value={quantity} min={1} onChange={e => setQuantity(parseInt(e.target.value))} />
      <p>Total: ${totalPrice}</p>
      <button type="submit">Confirm Purchase</button>
    </form>
  );
}

export default OrderForm;
