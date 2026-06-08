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
import GroupsIcon from "@mui/icons-material/Groups";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import PaymentsIcon from "@mui/icons-material/Payments";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import { ROUTES } from "../routes/RouteConstants";
import CategoryIcon from "@mui/icons-material/Category";

export const AdminLayout = () => {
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
      <Sidebar
        open={open}
        menuItems={[
          {
            name: "Dashboard",
            icon: <DashboardIcon />,
            path: `/admin/${ROUTES.DASHBOARD}`,
          },
          {
            name: "Category",
            icon: <CategoryIcon />,
            path: ``,
          },
          { name: "Services", icon: <HomeRepairServiceIcon /> },
          { name: "Bookings", icon: <LibraryBooksIcon /> },
          { name: "Customers", icon: <GroupsIcon /> },
          { name: "Payments", icon: <PaymentsIcon /> },
          { name: "Reports", icon: <AssessmentIcon /> },
          {
            name: "Profile",
            icon: <AccountBoxIcon />,
            path: `/admin/${ROUTES.PROFILE}`,
          },
          { name: "Settings", icon: <SettingsIcon /> },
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
