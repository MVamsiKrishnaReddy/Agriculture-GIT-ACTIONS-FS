import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Divider,
  Box,
  Stack,
  Button,
} from '@mui/material';

export default function About() {
  return (
    <Container maxWidth="md" sx={{ mt: 10, mb: 10 }}>
      <Paper elevation={9} sx={{ p: 6, borderRadius: 4 }}>
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          fontWeight="bold"
          color="primary"
          sx={{ mb: 4 }}
        >
          About AgroDirect
        </Typography>

        <Typography variant="body1" paragraph sx={{ fontSize: 19, lineHeight: 1.65 }}>
          AgroDirect is an innovative farm-to-market platform designed to empower farmers by providing them a direct connection to customers.
          By eliminating intermediaries, we ensure fair pricing, fresher produce, and foster sustainable agricultural practices.
          Our website allows farmers and customers to manage products, orders, and communicate effectively in a user-friendly environment.
        </Typography>

        <Divider sx={{ my: 5 }} />

        <Typography variant="h5" fontWeight="medium" gutterBottom>
          Our Vision
        </Typography>
        <Typography variant="body2" paragraph sx={{ fontSize: 17, mb: 5 }}>
          To revolutionize the agricultural supply chain with modern technology, enhancing transparency, efficiency,
          and accessibility for all stakeholders involved in farming and commerce.
        </Typography>

        <Typography variant="h5" fontWeight="medium" gutterBottom>
          Key Benefits
        </Typography>
        <Box component="ul" sx={{ pl: 4, mb: 6, fontSize: 17, lineHeight: 1.5 }}>
          <li>Direct market access for farmers, eliminating middlemen</li>
          <li>Efficient order and inventory management</li>
          <li>Insightful dashboards for transparent analytics</li>
          <li>Fully responsive web experience optimized for desktop users</li>
          <li>Clean, intuitive UI powered by Material UI and Bootstrap</li>
        </Box>

        <Stack direction="row" spacing={4} justifyContent="center">
          <Button variant="contained" size="large" href="#features" sx={{ minWidth: 180 }}>
            Discover Features
          </Button>
          <Button variant="outlined" size="large" href="#contact" sx={{ minWidth: 180 }}>
            Contact Support
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
