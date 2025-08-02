import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg'

export default function Header() {
  const { token, logout } = useAuth();


  return (
    <header>
        <img style={{marginLeft: "90px", width: "40px"}} src={logo} alt="To Do List" />
      <nav>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          {token && <NavLink to="/todo">ToDo</NavLink>}
          <NavLink to="/quotes">Цитаты</NavLink>
          <NavLink to="/tips">Кеңестер</NavLink>
          {token && <NavLink to="/add-quote">Свой цитат</NavLink>}
          {token && <NavLink to="/profile">Profile</NavLink>}
        </div>
      </nav>
    </header>
  );
}