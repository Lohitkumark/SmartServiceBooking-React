import React, { useEffect, useState } from "react";
import { Navbar } from "../components/common/Navbar";
import { Sidebar } from "../components/common/Sidebar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import { Outlet, useNavigate } from "react-router-dom";
import { UserService } from "../services/UserServices";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../redux/Slices/profileSlice";

export const MainLayout = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");
  const dispatch = useDispatch();

  const profile = useSelector((state) => {
    return state?.profile?.profile;
  });

  const getUserProfile = async () => {
    const res = await UserService.getUserPofile();

    if (res?.data) {
      dispatch(setProfile(res?.data));
    }
  };

  useEffect(() => {
    if (profile === null) {
      getUserProfile();
    }
  }, [profile]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token]);

  const handleDrawerOpen = () => {
    setOpen(!open);
  };
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f1f1f1",
      }}
    >
      <CssBaseline />
      <Navbar handleDrawerOpen={handleDrawerOpen} />
      <Sidebar open={open} />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};
