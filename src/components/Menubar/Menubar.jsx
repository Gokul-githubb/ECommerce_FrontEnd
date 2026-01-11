import React, { useContext } from 'react'
import './Menubar.css';
import { assets } from '../../assets/assets';
import {Link, useLocation, useNavigate} from 'react-router-dom'
import {AppContext} from '../../context/AppContext';

function Menubar() {

    const {setAuthData,auth}=useContext(AppContext);
    const navigate=useNavigate();
    const location=useLocation();
    const logout=()=>{
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setAuthData(null,null);
        navigate("/login");
    }

    const isActive=(path)=>{
        return location.pathname===path;
    }

    const isAdmin=auth.role==='ROLE_ADMIN';
  return (
    <div>
        {console.log(auth.role)}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2">
    <Link className="navbar-brand" to="/">
        <img src={assets.logo} alt="Logo" height="40"/>
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse p-2" id="navbarNav">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <Link className={`nav-link ${isActive('/dashboard')?'fw-bold text-warning':''}`} to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
                <Link className={`nav-link ${isActive('/explore')?'fw-bold text-warning':''}`} to="/explore">Explore</Link>
            </li>
                      {
                          isAdmin && (
                              <>
                                  <li className="nav-item">
                                      <Link className={`nav-link ${isActive('/item') ? 'fw-bold text-warning' : ''}`} to="/item">Manage Items</Link>
                                  </li>
                                  <li className="nav-item">
                                      <Link className={`nav-link ${isActive('/category') ? 'fw-bold text-warning' : ''}`} to="/category">Manage Categories</Link>
                                  </li>
                                  <li className="nav-item">
                                      <Link className={`nav-link ${isActive('/user') ? 'fw-bold text-warning' : ''}`} to="/user">Manage Users</Link>
                                  </li>
                              </>
                          )
                      }
                <li className='nav-item'>
                        <Link className={`nav-link ${isActive('/orders')?'fw-bold text-warning':''}`} to="/orders">Order History</Link>
                </li>
        </ul>
        <ul className="navbar-nav ms-auto ms-md-0 me-3 me-lg-4">
            <li className="nav-item dropdown">
               <a href="#" className="nav-link dropdown-toggle" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <img src={assets.profile} height={32} width={32} alt="" className='profile-pic'/>
               </a>
               <ul className="dropdown-menu dropdown-menu-end" aria-labelledby='navbarDropdown'>
                    <li>
                        <a href="#!" className="dropdown-item">Settings</a>
                        </li>
                        <li>
                         <a href="#!" className="dropdown-item">Activity Log</a>
                         </li>
                         <li>
                            <hr className="dropdown-divider" />
                         </li>
                         <li>
                          <a href="#!" className="dropdown-item" onClick={logout}>Log out</a>
                        
                    </li>
               </ul>
            </li>
        </ul>
        
    </div>
</nav>
    </div>
  )
}

export default Menubar;