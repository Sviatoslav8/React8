import { Link, NavLink } from "react-router-dom"
import "./NavBar.css"

const NavBar = ({isLogin,user,onSetIsLogin,onSetUser}) => {
    const lists = [
        {to:"/",label:"Home"},
        {to:"/books",label:"Books"},
        {to:"/login",label:"Login"},
    ]
    const listsLogin = [
        {to:"/",label:"Home"},
        {to:"/books",label:"Books"},
        {to:"/books/new",label:"Add Book"},
    ]

    const handleExit = ()=>{
        onSetIsLogin(prev => !prev);
        onSetUser("");
    }
  return (
    <div className="navBar">
        <h2 className="title">Бібліотека</h2>
        <div className="item">
            {isLogin ? listsLogin.map((list)=>(
                <NavLink key={list.to} to={list.to}>
                    {list.label}
                </NavLink>)):lists.map((list)=>(
                <NavLink key={list.to} to={list.to}>
                    {list.label}
                </NavLink>
            ))}
            {isLogin ? <div className="item-login-user"><p className="user-login">{user}</p><Link className="exitBtn" to="/" onClick={handleExit}>Вийти</Link></div>:""}
        </div>
    </div>
  )
}

export default NavBar
