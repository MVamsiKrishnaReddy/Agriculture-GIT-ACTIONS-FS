import React from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import CustomerHomePage from './CustomerHomePage';
import CustomerProfile from './CustomerProfile';
import UpdateProfile from './UpdateProfile';
import CustomerLogin from './CustomerLogin';
import CustomerRegistration from './CustomerRegistration';
import CustomerBuyProducts from './CustomerBuyProducts';
import 'bootstrap/dist/css/bootstrap.min.css';

// MUI icons
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAuth } from '../contextapi/AuthContext';

export default function CustomerNavBar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();    // Clear context login states + localStorage
    navigate('/'); // Redirect to main nav bar page
  };

  return (
    <div className="d-flex">
      <nav className="d-flex flex-column bg-primary vh-100 p-3" style={{ width: '220px' }}>
        <Link className="navbar-brand mb-4 text-white fs-5 fw-bold" to="/customerhome">
          Welcome Customer
        </Link>
        <ul className="nav nav-pills flex-column">
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/customerhome">
              <HomeIcon className="me-2" fontSize="small" /> Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/customerprofile">
              <PersonIcon className="me-2" fontSize="small" /> Profile
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/updateprofile">
              <EditIcon className="me-2" fontSize="small" /> Update Profile
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/customerbuyproducts">
              <ShoppingCartIcon className="me-2" fontSize="small" /> Buy Products
            </Link>
          </li>
          <li className="nav-item mt-auto">
            <span
              role="button"
              tabIndex={0}
              className="nav-link text-white d-flex align-items-center"
              style={{ cursor: 'pointer' }}
              onClick={handleLogout}
              onKeyDown={(e) => { if(e.key === 'Enter') handleLogout(); }}
            >
              <LogoutIcon className="me-2" fontSize="small" /> Logout
            </span>
          </li>
        </ul>
      </nav>

      <div className="flex-grow-1">
        <Routes>
          <Route path="/customerhome" element={<CustomerHomePage />} />
          <Route path="/customerprofile" element={<CustomerProfile />} />
          <Route path="/updateprofile" element={<UpdateProfile />} />
          <Route path="/customerbuyproducts" element={<CustomerBuyProducts />} />
          <Route path="/customerlogin" element={<CustomerLogin />} />
          <Route path="/customerregistration" element={<CustomerRegistration />} />
        </Routes>
      </div>
    </div>
  );
}
