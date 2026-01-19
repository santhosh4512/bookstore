import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import reactImg from './images/react.png';
import springImg from './images/springboot.png';
import javaImg from './images/java.png';
import Header from './components/Header';
import Footer from './components/Footer';
import BookList from './components/BookList';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import AddBook from './components/AddBook'; // optional

function App() {
  const [books, setBooks] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch("http://localhost:8080/api/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error(err));
  };

  const addToCart = (book) => setCartItems([...cartItems, book]);
  const removeFromCart = (id) => setCartItems(cartItems.filter(item => item.id !== id));
  const handleAddBook = (newBook) => setBooks([...books, newBook]);

  const getBookImage = (title) => {
    if(title.toLowerCase().includes("react")) return reactImg;
    if(title.toLowerCase().includes("spring")) return springImg;
    if(title.toLowerCase().includes("java")) return javaImg;
    return null;
  }

  return (
    <Router>
      <div className="app-container">
        <Header />

        <div className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <AddBook onAdd={handleAddBook} />
                <BookList books={books.filter(book => !book.hidden)} addToCart={addToCart} getBookImage={getBookImage} />
              </>
            }/>
            <Route path="/book/:id" element={<BookDetails addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
