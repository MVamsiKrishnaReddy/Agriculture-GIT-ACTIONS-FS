import { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function CustomerRegistration() {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    dob: '',
    email: '',
    username: '',
    password: '',
    mobileno: '',
    location: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Environment variable for API base URL
  const baseUrl = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${baseUrl}/customer/registration`, formData);
      if (response.status === 200) {
        setMessage(response.data);
        setError('');
        setFormData({
          name: '',
          gender: '',
          dob: '',
          email: '',
          username: '',
          password: '',
          mobileno: '',
          location: ''
        });
      }
    } catch (err) {
      setMessage('');
      if (err.response) {
        setError(err.response.data);
      } else {
        setError('An unexpected error occurred.');
      }
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-lg p-4 rounded-4 border-0">
            <h3 className="text-center mb-4 fw-bold" style={{ textDecoration: 'underline' }}>
              Customer Registration
            </h3>

            {message && <p className="text-center text-success fw-bold">{message}</p>}
            {error && <p className="text-center text-danger fw-bold">{error}</p>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="gender" className="form-label fw-semibold">Gender</label>
                <select
                  id="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="form-select rounded-pill shadow-sm"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="dob" className="form-label fw-semibold">Date of Birth</label>
                <input
                  type="date"
                  id="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="username" className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  id="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Choose a username"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Enter a password"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="mobileno" className="form-label fw-semibold">Mobile No</label>
                <input
                  type="number"
                  id="mobileno"
                  value={formData.mobileno}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Enter your mobile number"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="location" className="form-label fw-semibold">Location</label>
                <input
                  type="text"
                  id="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-control rounded-pill shadow-sm"
                  placeholder="Enter your city or area"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 btn-lg rounded-pill shadow-sm">
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
