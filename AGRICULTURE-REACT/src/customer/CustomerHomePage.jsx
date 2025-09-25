import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function CustomerHomePage() {
  const [customer, setCustomer] = useState("");

  useEffect(() => {
    const storedCustomer = sessionStorage.getItem('customer');
    if (storedCustomer) {
      setCustomer(JSON.parse(storedCustomer));
    }
  }, []);

  return (
    <div className="container mt-5">
      {customer ? (
        <div className="card text-center shadow-sm">
          <div className="card-body">
            <h3 className="card-title mb-3">Hello, {customer.name}!</h3>
            <p className="card-text">Welcome to your customer dashboard.</p>
          </div>
        </div>
      ) : (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading profile...</p>
        </div>
      )}
    </div>
  );
}
