import { Link } from "react-router-dom"
import "./Login.css"

const Login = ({onSetIsLogin,onSetUser}) => {
  return (
    <main className="container-login">
      <div className="item-login">
        <div className="flex-item">
          <h1 className="title-login">Вхід до системи</h1>
          <p className="description-login">Увійдіть, щоб додавати книги</p>
          <p className="text-input">Email</p>
          <input type="email" onChange={(e)=>onSetUser(e.target.value)} placeholder="example@gmail.com"/>
          <p className="text-input">Пароль</p>
          <input type="password" placeholder="Введіть пароль"/>
          <Link to="/" onClick={()=>onSetIsLogin(prev=>!prev)} className="loginBtn">Увійти</Link>
        </div>
      </div>
      
    </main>
  )
}

export default Login
