import { Link } from 'react-router-dom'
import "./Home.css"

const Home = ({user}) => {
  return (
    <main className='container-home'>
      <div className='home-item'>
        <h1 className='title-home'>Ласкаво просимо {user ? user : ""} до бібліотеки!</h1>
        <p className='text'>Ваша персональна колекція української літератури</p>
        <p className='text-description'>Тут ви знайдете найкращі твори української класики. Переглядайте каталог, читайте описи книг та додавайте нові книги до колекції</p>
        <Link to="/books" className='showBtn'>Переглянути Каталог</Link>
      </div>
    </main>
  )
}

export default Home
