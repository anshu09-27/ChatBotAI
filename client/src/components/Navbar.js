import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { useNavigate, NavLink } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Navbar = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const loggedIn = !!localStorage.getItem("authToken");

  // Handle logout
  const handleLogout = async () => {
    try {
      await axios.get("/api/v1/auth/logout"); // GET method matches backend
      localStorage.removeItem("authToken");
      localStorage.removeItem("user"); // remove user info too
      toast.success("Logout successful");
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error("Logout failed");
    }
  };

  return (
    <Box
      width={"100%"}
      backgroundColor={theme.palette.background.alt}
      p="1rem 6%"
      textAlign={"center"}
      sx={{ boxShadow: 3, mb: 2 }}
    >
      <Typography variant="h1" color="primary" fontWeight="bold">
        AI GPT3 Clone
      </Typography>

      {loggedIn ? (
        <>
          <NavLink to="/" style={{ margin: "0 1rem" }}>
            Home
          </NavLink>
          <NavLink to="/login" onClick={handleLogout} style={{ margin: "0 1rem" }}>
            Logout
          </NavLink>
        </>
      ) : (
        <>
          <NavLink to="/register" style={{ margin: "0 1rem" }}>
            Sign Up
          </NavLink>
          <NavLink to="/login" style={{ margin: "0 1rem" }}>
            Sign In
          </NavLink>
        </>
      )}
    </Box>
  );
};

export default Navbar;
