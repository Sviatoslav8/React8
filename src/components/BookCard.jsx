import { Link } from "react-router-dom"
import "./BookCard.css"

const BookCard = ({id,title,author,cover,year,genre}) => {
  return (
    <div className="container-card">
        <div className="container-img">
            <img src={cover} alt={title} className="img-card"/>
        </div>
      <h3 className="title-card">{title}</h3>
      <p className="author-card"><i>{author}</i></p>
      <div className="item-card">
        <p className="genre-card">{genre}</p>
        <p className="year-card">{year}</p>
      </div>
      <Link to={`/books/${id}`} className="more-info-btn">Детальніше</Link>
    </div>
  )
}

export default BookCard
