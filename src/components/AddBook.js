import React, { useState } from "react";

const AddBook = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ title, author, price, hidden: false }); // hidden false for new books
    setTitle(""); setAuthor(""); setPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-book-form">
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBook;
