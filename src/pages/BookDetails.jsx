import { useParams } from "react-router-dom"
import { Link } from "react-router-dom";
import "./BookDetails.css";


const BookDetails = ({books}) => {
    const {id} = useParams();
    const book = books.find(b => b.id === Number(id)|| b.id === id);
    console.log(book);
  return (
    <main className="container-details">
        <div className="item-details">
            <div className="container-img-details">
                <img src={book.cover} alt={book.title} className="img-card-details"/>
            </div>
                <h3 className="title-card">{book.title}</h3>
                <p className="author-card"><i>{book.author}</i></p>
                <div className="deatils-item-description">
                    <p>Опис:</p>
                    <p>{book.description}</p>
                </div>
                
            <div className="item-card">
                <p className="genre-card">{book.genre}</p>
                <p className="year-card">{book.year}</p>
            </div>
            <Link to={`/books`} className="more-info-btn">Назад</Link>
        </div>
    </main>
    
  )
}

export default BookDetails
