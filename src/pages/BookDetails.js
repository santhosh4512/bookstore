import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BookDetails = ({ addToCart }) => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8080/api/books/${id}`)
      .then(res => res.json())
      .then(data => setBook(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div style={{padding:"20px"}}>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Price: ${book.price}</p>
      <p>Description: {book.description || "No description available"}</p>
      <button onClick={() => { addToCart(book); navigate("/cart"); }}>Add to Cart</button>
    </div>
  );
};

export default BookDetails;

