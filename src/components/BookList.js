import React from "react";
import { useNavigate } from "react-router-dom";

const BookList = ({ books, addToCart, getBookImage }) => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Book List</h1>
      <div className="book-list">
        {books.filter(book => !book.hidden).map(book => (
          <div key={book.id} className="book-card">
            {getBookImage(book.title) && <img src={getBookImage(book.title)} alt={book.title} />}
            <h3>{book.title}</h3>
            <p>Price: ${book.price}</p>
            <button onClick={() => navigate(`/book/${book.id}`)}>View Details</button>
            <button onClick={() => addToCart(book)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ✅ Make sure to export default
export default BookList;


