import { useState } from 'react';
import axios from 'axios';
import config from '../config';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: '',
    email: '',
    mobileno: '',
    location: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${config.url}/sendemail`, formData);
      setMessage(response.data);
      setError('');
      setFormData({ name: '', subject: '', message: '', email: '', mobileno: '', location: '' });
    } catch (err) {
      setError('Failed to send email');
      setMessage('');
      console.error(err);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-lg p-4 rounded-4 border-0">
           <h3 className="text-center text-decoration-underline mb-4">Contact Us</h3>


            {message && <p className="text-center text-success fw-bold">{message}</p>}
            {error && <p className="text-center text-danger fw-bold">{error}</p>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control rounded-pill shadow-sm"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="form-control rounded-pill shadow-sm"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject of your message"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">Message</label>
                <textarea
                  id="message"
                  className="form-control rounded-3 shadow-sm"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="4"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  id="email"
                  className="form-control rounded-pill shadow-sm"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="mobileno" className="form-label fw-semibold">Mobile No</label>
                <input
                  type="number"
                  id="mobileno"
                  className="form-control rounded-pill shadow-sm"
                  value={formData.mobileno}
                  onChange={handleChange}
                  placeholder="Enter your mobile number"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="location" className="form-label fw-semibold">Location</label>
                <input
                  type="text"
                  id="location"
                  className="form-control rounded-pill shadow-sm"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Your city or area"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 btn-lg rounded-pill shadow-sm">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
