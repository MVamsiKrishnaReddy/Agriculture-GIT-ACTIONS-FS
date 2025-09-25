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
import { Agriculture as AgricultureIcon, PhotoCamera } from "@mui/icons-material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

export default function FarmerProfile() {
  const [farmer, setFarmer] = useState(null);
  const [profilePic, setProfilePic] = useState(null);

  // Use environment variable for backend URL
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchFarmerProfile = async () => {
      const storedFarmer = sessionStorage.getItem("farmer");
      if (storedFarmer) {
        const farmerData = JSON.parse(storedFarmer);
        setFarmer(farmerData);

        // Example: fetch latest profile from backend (optional)
        try {
          const res = await axios.get(`${baseUrl}/farmer/profile?id=${farmerData.id}`);
          if (res.data) setFarmer(res.data);
          toast.success("Farmer profile loaded successfully 🌾", { autoClose: 2000 });
        } catch (err) {
          console.error(err);
          toast.warn("Loaded profile from local session ⚠️", { autoClose: 2000 });
        }
      } else {
        toast.error("No farmer data found ⚠️", { autoClose: 2000 });
      }
    };

    fetchFarmerProfile();
  }, [baseUrl]);

  const handleImageUpload = (event) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setProfilePic(URL.createObjectURL(file));
      toast.info("Profile picture updated 📸", { autoClose: 2000 });
      // Optionally, send to backend:
      // const formData = new FormData();
      // formData.append("profilePic", file);
      // axios.post(`${baseUrl}/farmer/uploadProfilePic`, formData);
    }
  };

  if (!farmer) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <CircularProgress color="success" />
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
                sx={{ bgcolor: "success.main", width: 64, height: 64 }}
              >
                {!profilePic && <AgricultureIcon sx={{ fontSize: 40 }} />}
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
              {farmer.name}
            </Typography>
          }
          subheader="Farmer Profile"
        />
        <Divider />
        <CardContent>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Gender:</strong> {farmer.gender}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Date of Birth:</strong> {farmer.dob}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Email:</strong> {farmer.email}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Username:</strong> {farmer.username}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Mobile No:</strong> {farmer.mobileno}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Location:</strong> {farmer.location}
          </Typography>
        </CardContent>
      </Card>
      <ToastContainer position="top-right" />
    </Container>
  );
}
