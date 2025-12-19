import "./NotFound.css"
import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <main className="container-notFound">
      <div className='item-notFound'>
        <h2 className='title-notFound'>Такої сторінки не існує</h2>
        <Link to="/" className="notFoundBtn">Вернутись на головну сторінку</Link>
      </div>
    </main>
  )
}

export default NotFound
