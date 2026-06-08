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
import DashboardIcon from "@mui/icons-material/Dashboard";
import HomeRepairServiceIcon from "@mui/icons-material/HomeRepairService";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import { ROUTES } from "../routes/RouteConstants";

export const CustomerLayout = () => {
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
        overflowY: "hidden",
      }}
    >
      <CssBaseline />
      <Navbar handleDrawerOpen={handleDrawerOpen} />
      <Sidebar
        open={open}
        menuItems={[
          {
            name: "Dashboard",
            icon: <DashboardIcon />,
            path: `/customer/${ROUTES.DASHBOARD}`,
          },
          {
            name: "Services",
            icon: <HomeRepairServiceIcon />,
            path: `/customer/${ROUTES.SERVICES}`,
          },
          {
            name: "Bookings",
            icon: <LibraryBooksIcon />,
            path: `/customer/${ROUTES.BOOKINGS}`,
          },
          {
            name: "Profile",
            icon: <AccountBoxIcon />,
            path: `/customer/${ROUTES.PROFILE}`,
          },
          {
            name: "Settings",
            icon: <SettingsIcon />,
            path: `/customer/${ROUTES.SETTINGS}`,
          },
        ]}
      />
      <Box sx={{ flexGrow: 1 }}>
        <Toolbar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            overflowY: "auto",
            height: "calc(100vh - 64px)",
            "&::-webkit-scrollbar": {
              width: 8,
            },

            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#888",
              borderRadius: 2,
            },

            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "#555",
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};
