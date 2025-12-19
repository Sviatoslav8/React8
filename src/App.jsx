import NavBar from "./components/NavBar"
import {Routes,Route} from "react-router-dom"
import Home from "./pages/Home"
import "./App.css"
import Login from "./pages/Login"
import {booksData} from "./mocks/booksData";
import Books from "./pages/Books"
import NotFound from "./pages/NotFound"
import { useState } from "react"
import AddBook from "./pages/AddBook"
import BookDetails from "./pages/BookDetails"

function App() {
  const [books,setBook] = useState([...booksData]);
  const [filterCrad,setFilterCard] = useState("");
  const [user,setUser] = useState("");
  const [isLogin,setIsLogin] = useState(false);
  const filterCards = books.filter(book => book.genre === filterCrad);
  

  return (
    <div className="app">
      <NavBar isLogin={isLogin} onSetUser={setUser} user={user} onSetIsLogin={setIsLogin}/>
        <Routes>
          <Route path="/" element={<Home user={user}/>}/>
          <Route path="/books" element={<Books books={filterCrad !== "" ? filterCards : books} filterCrad={filterCrad} onSetFilter={setFilterCard}/>}/>
          <Route path="/login" element={<Login onSetIsLogin={setIsLogin} onSetUser={setUser}/>}/>
          <Route path="/books/new" element={<AddBook books={books} onSetBook={setBook}/>}/>
          <Route path="/books/:id" element={<BookDetails books={books}/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
    </div>
  )
}

export default App
