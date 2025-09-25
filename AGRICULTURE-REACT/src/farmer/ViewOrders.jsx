import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ViewOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const farmerId = sessionStorage.getItem('farmerId');
        const response = await axios.get(`${baseUrl}/farmer/orders?farmerId=${farmerId}`);
        setOrders(response.data);
        setError('');
      } catch (err) {
        const errMsg = 'Failed to fetch orders: ' + err.message;
        setError(errMsg);
        toast.error(errMsg, { position: 'top-center' });
      }
    };

    fetchOrders();
  }, [baseUrl]);

  return (
    <Box sx={{ mt: 5, px: 3 }}>
      <Typography variant="h5" gutterBottom>
        My Orders
      </Typography>

      {error ? (
        <Typography color="error">{error}</Typography>
      ) : orders.length === 0 ? (
        <Typography>No Orders Found</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table aria-label="orders table" size="small">
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer Name</TableCell>
                <TableCell>Product</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Total Cost</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{order.productName}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>₹{order.totalCost}</TableCell>
                  <TableCell>{order.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <ToastContainer />
    </Box>
  );
}
