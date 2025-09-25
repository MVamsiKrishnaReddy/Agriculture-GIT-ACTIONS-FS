import React from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import AddFarmer from './AddFarmer';
import AdminHome from './AdminHome';
import AdminLogin from './AdminLogin';
import ViewAllProducts from './ViewAllProducts';
import ViewCustomers from './ViewCustomers';
import ViewFarmers from './ViewFarmers';
import 'bootstrap/dist/css/bootstrap.min.css';

// MUI icons
import HomeIcon from '@mui/icons-material/Home';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupIcon from '@mui/icons-material/Group';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAuth } from '../contextapi/AuthContext';

export default function AdminNavBar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();    // Clear login state and localStorage
    navigate('/'); // Redirect to main nav bar page
  };

  return (
    <div className="d-flex">
      <nav className="d-flex flex-column bg-primary vh-100 p-3" style={{ width: '220px' }}>
        <span className="navbar-brand mb-4 text-white fs-5 fw-bold">Welcome Admin</span>
        <ul className="nav nav-pills flex-column">
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/adminhome">
              <HomeIcon className="me-2" fontSize="small" /> Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/addfarmer">
              <PersonAddIcon className="me-2" fontSize="small" /> Add Farmer
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/viewfarmers">
              <GroupIcon className="me-2" fontSize="small" /> View Farmers
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/viewcustomers">
              <PeopleIcon className="me-2" fontSize="small" /> View Customers
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white d-flex align-items-center" to="/viewallproducts">
              <InventoryIcon className="me-2" fontSize="small" /> Products
            </Link>
          </li>
          <li className="nav-item mt-auto">
            <span
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              className="nav-link text-white d-flex align-items-center"
              onClick={handleLogout}
              onKeyDown={(e) => { if (e.key === 'Enter') handleLogout(); }}
            >
              <LogoutIcon className="me-2" fontSize="small" /> Logout
            </span>
          </li>
        </ul>
      </nav>

      <div className="flex-grow-1 container mt-4">
        <Routes>
          <Route path="/adminhome" element={<AdminHome />} />
          <Route path="/addfarmer" element={<AddFarmer />} />
          <Route path="/viewfarmers" element={<ViewFarmers />} />
          <Route path="/viewcustomers" element={<ViewCustomers />} />
          <Route path="/viewallproducts" element={<ViewAllProducts />} />
          <Route path="/adminlogin" element={<AdminLogin />} />
        </Routes>
      </div>
    </div>
  );
}
