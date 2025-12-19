import BookCard from "../components/BookCard"
import "./Books.css"


const Books = ({books,onSetFilter,filterCrad}) => {
  return (
    <main className="container-books">
      <div className="item-books">
        <div className="flex-books">
          <h1 className="title-books">Каталог книг</h1>
          <div className="container-filter">
            <p className="text-filter"><strong>Фільтр по жанру:</strong></p>
            <select onChange={(e)=>onSetFilter(e.target.value)} className="select-filter">
              <option value="">Всі жанри</option>
              <option value="повість">Повість</option>
              <option value="роман">Роман</option>
              <option value="драма">Драма</option>
              <option value="поема">Поема</option>
          </select>
          </div>
          <div className="item-crads">
            {books.map((book)=>(
              <BookCard key={book.id} id={book.id} title={book.title} author={book.author} genre={book.genre} year={book.year} cover={book.cover} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Books
