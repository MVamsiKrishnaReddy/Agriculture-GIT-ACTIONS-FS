import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import Contact from './Contact';
import PageNotFound from './PageNotFound';
import Home from './Home';
import About from './About';
import CustomerLogin from './../customer/CustomerLogin';
import CustomerRegistration from './../customer/CustomerRegistration';
import AdminLogin from './../admin/AdminLogin';
import FarmerLogin from './../farmer/FarmerLogin';

export default function MainNavBar() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <nav className="d-flex flex-column bg-primary vh-100 p-3" style={{ width: '220px' }}>
        <Link className="navbar-brand mb-4 text-white fs-5 fw-bold" to="/">
          AgroDirect
        </Link>
        <ul className="nav nav-pills flex-column">
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/">Home</Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/about">About</Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/customerregistration">Register</Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/contact">Contact</Link>
          </li>
          <li className="nav-item dropdown mt-auto">
            <span
              className="nav-link dropdown-toggle text-white"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ cursor: "pointer" }}
            >
              Login
            </span>
            <ul className="dropdown-menu dropdown-menu-dark">
              <li><Link className="dropdown-item" to="/customerlogin">Customer</Link></li>
              <li><Link className="dropdown-item" to="/farmerlogin">Farmer</Link></li>
              <li><Link className="dropdown-item" to="/adminlogin">Admin</Link></li>
            </ul>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} exact />
          <Route path="/about" element={<About />} exact />
          <Route path="/customerregistration" element={<CustomerRegistration />} exact />
          <Route path="/customerlogin" element={<CustomerLogin />} exact />
          <Route path="/adminlogin" element={<AdminLogin />} exact />
          <Route path="/farmerlogin" element={<FarmerLogin />} exact />
          <Route path="/contact" element={<Contact />} exact />
          <Route path="*" element={<PageNotFound />} exact />
        </Routes>
      </div>
    </div>
  );
}
