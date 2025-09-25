import React from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import FarmerDashBoard from './FarmerDashBoard';
import FarmerProfile from './FarmerProfile';
import AddProduct from './AddProduct';
import ViewOrders from './ViewOrders';
import 'bootstrap/dist/css/bootstrap.min.css';

// MUI icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import AddBoxIcon from '@mui/icons-material/AddBox';
import ListAltIcon from '@mui/icons-material/ListAlt';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAuth } from '../contextapi/AuthContext';

export default function FarmerNavBar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();          // Reset login states and clear storage
    navigate('/');     // Route to main nav bar or home page
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <nav className="d-flex flex-column bg-primary vh-100 p-3" style={{ width: '220px' }}>
        <Link className="navbar-brand mb-4 text-white fs-5 fw-bold" to="/farmerdashboard">
          Welcome Farmer
        </Link>
        <ul className="nav nav-pills flex-column">
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/farmerdashboard">
              <DashboardIcon className="me-2" fontSize="small" /> Dashboard
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/farmerprofile">
              <PersonIcon className="me-2" fontSize="small" /> Farmer Profile
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/addproduct">
              <AddBoxIcon className="me-2" fontSize="small" /> Add Product
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/vieworders">
              <ListAltIcon className="me-2" fontSize="small" /> View Orders
            </Link>
          </li>
          <li className="nav-item mt-auto">
            <span
              style={{ cursor: 'pointer' }}
              className="nav-link text-white d-flex align-items-center"
              onClick={handleLogout}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') handleLogout(); }}
            >
              <LogoutIcon className="me-2" fontSize="small" /> Logout
            </span>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1 container mt-4">
        <Routes>
          <Route path="/farmerdashboard" element={<FarmerDashBoard />} />
          <Route path="/farmerprofile" element={<FarmerProfile />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/vieworders" element={<ViewOrders />} />
        </Routes>
      </div>
    </div>
  );
}
