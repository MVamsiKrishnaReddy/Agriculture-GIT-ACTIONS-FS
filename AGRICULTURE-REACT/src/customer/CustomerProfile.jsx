import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Typography,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  Box,
} from "@mui/material";
import { Person as PersonIcon, PhotoCamera } from "@mui/icons-material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CustomerProfile() {
  const [customer, setCustomer] = useState(null);
  const [profilePic, setProfilePic] = useState(null);

  // Environment variable for future API calls
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const storedCustomer = sessionStorage.getItem("customer");
    if (storedCustomer) {
      setCustomer(JSON.parse(storedCustomer));
      toast.success("Profile loaded successfully 🎉", { autoClose: 2000 });
    } else {
      toast.error("No customer data found ⚠️", { autoClose: 2000 });
    }
  }, []);

  const handleImageUpload = (event) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setProfilePic(URL.createObjectURL(file));
      toast.info("Profile picture updated 📸", { autoClose: 2000 });

      // Optional: future upload to backend
      // const formData = new FormData();
      // formData.append("profilePic", file);
      // axios.post(`${baseUrl}/customer/uploadProfilePic`, formData);
    }
  };

  if (!customer) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <CircularProgress color="primary" />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Loading profile...
        </Typography>
        <ToastContainer position="top-right" />
      </Container>
    );
  }

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ marginTop: "50px" }}
    >
      <Card
        sx={{
          width: 420,
          boxShadow: 6,
          borderRadius: 4,
          background: "linear-gradient(145deg, #f9f9f9, #e6e6e6)",
        }}
      >
        <CardHeader
          avatar={
            <Box position="relative">
              <Avatar
                src={profilePic || ""}
                sx={{ bgcolor: "primary.main", width: 64, height: 64 }}
              >
                {!profilePic && <PersonIcon sx={{ fontSize: 40 }} />}
              </Avatar>

              <IconButton
                color="primary"
                component="label"
                sx={{
                  position: "absolute",
                  bottom: -5,
                  right: -5,
                  bgcolor: "white",
                  boxShadow: 2,
                  "&:hover": { bgcolor: "grey.200" },
                }}
              >
                <PhotoCamera fontSize="small" />
                <input
                  hidden
                  accept="image/*"
                  type="file"
                  onChange={handleImageUpload}
                />
              </IconButton>
            </Box>
          }
          title={
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {customer.name || "Valued Customer"}
            </Typography>
          }
          subheader="Customer Profile"
        />
        <Divider />
        <CardContent>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Gender:</strong> {customer.gender}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Date of Birth:</strong> {customer.dob}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Email:</strong> {customer.email}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Username:</strong> {customer.username}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Mobile No:</strong> {customer.mobileno}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Company:</strong> {customer.location}
          </Typography>
        </CardContent>
      </Card>
      <ToastContainer position="top-right" />
    </Container>
  );
}
