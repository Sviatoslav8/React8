import { Link } from "react-router-dom"
import "./AddBook.css"

const AddBook = ({books,onSetBook}) => {
    const newBook = {
        id: null,
        title: '',
        author: '',
        genre: '',
        year: null,
        description: '',
        cover: ''
    };

    const handleAdd = ()=>{
        newBook.id = crypto.randomUUID();
        onSetBook([...books,newBook]);
        console.log(newBook);
    }

  return (
    <main className="container-addBook">
      <div className="item-add">
        <div className="flex-add">
            <h1 className="title-add">Додати нову книгу</h1>
            <p>Назва книги</p>
            <input type="text" onChange={(e)=>newBook.title = e.target.value} placeholder="Введіть назву"/>
            <p>Автор</p>
            <input type="text" onChange={(e)=>newBook.author = e.target.value} placeholder="Введіть автора"/>
            <div className="item-addBook">
                <div>
                    <p>Жанр</p>
                    <select onChange={(e)=>newBook.genre = e.target.value} className="genre-add">
                        <option value="повість">Повість</option>
                        <option value="роман">Роман</option>
                        <option value="поема">Поема</option>
                        <option value="драма">Драма</option>
                    </select>
                </div>
                <div>
                    <p>Рік видання</p>
                    <input type="number" onChange={(e)=>newBook.year = e.target.value} className="year-add"/>
                </div> 
            </div>
            <p>Опис</p>
            <textarea placeholder="Введіть опис книги" onChange={(e)=>newBook.description = e.target.value}></textarea>
            <p>URL обкладинки</p>
            <input type="link" onChange={(e)=>newBook.cover = e.target.value} placeholder="Введіть посилання на обкладинку"/>
            <Link to="/books" onClick={handleAdd} className="addBookBtn">Додати книгу</Link>
        </div>
      </div>
    </main>
  )
}

export default AddBook
