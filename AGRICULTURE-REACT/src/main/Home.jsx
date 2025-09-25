import React from 'react';
import { Container, Typography, Paper, Box, Stack, Button } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ mt: 10, mb: 10 }}>
      <Paper elevation={9} sx={{ padding: 6, borderRadius: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          color="primary"
          gutterBottom
          textAlign="center"
          fontWeight="bold"
          sx={{ mb: 4 }}
        >
          Welcome to AgroDirect
        </Typography>

        <Typography variant="body1" sx={{ fontSize: 19, lineHeight: 1.7, mb: 5 }}>
          AgroDirect bridges the gap between farmers and consumers by providing a transparent and efficient platform
          where fresh produce is sold directly from farms to your table. Our website empowers farmers with modern tools
          to manage products and orders while offering customers fresher, high-quality crops.
        </Typography>

        <Box sx={{ backgroundColor: '#f3f6f9', p: 4, borderRadius: 2, mb: 6 }}>
          <Typography variant="h5" fontWeight="medium" gutterBottom>
            Why Choose AgroDirect?
          </Typography>
          <ul style={{ fontSize: 17, lineHeight: 1.6, marginLeft: 20 }}>
            <li>Direct access to farmer’s fresh produce</li>
            <li>Fair pricing by eliminating middlemen</li>
            <li>Easy and transparent order tracking</li>
            <li>User-friendly web interface for product discovery</li>
            <li>Tools to support sustainable farming practices</li>
          </ul>
        </Box>

        <Stack direction="row" spacing={4} justifyContent="center">
          <Button variant="contained" size="large" href="#products" sx={{ minWidth: 180 }}>
            Explore Products
          </Button>
          <Button variant="outlined" size="large" href="#contact" sx={{ minWidth: 180 }}>
            Contact Us
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
