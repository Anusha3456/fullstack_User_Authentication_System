
import { useContext } from 'react';
import { Authcontext } from '../context/Authcontext';
import { Link } from 'react-router-dom';
import './navbar.css';  

const Navbar = () => {
 
  const { isAuthenticated, logout } = useContext(Authcontext);

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <button onClick={logout} className="logout-button">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
