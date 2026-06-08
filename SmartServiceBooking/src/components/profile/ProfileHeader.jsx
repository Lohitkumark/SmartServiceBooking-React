import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import { UserService } from "../../services/UserServices";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Divider from "@mui/material/Divider";
import EditProfile from "./EditProfile";

export const ProfileHeader = ({ profileData, handleEditProfileData }) => {
  const [editProfile, setEditProfile] = useState(false);

  const handleEditProfile = () => {
    setEditProfile(!editProfile);
  };

  return (
    <>
      <Card sx={{ mb: 2 }}>
        <Box sx={{ display: "flex", position: "relative", p: 2 }}>
          <Avatar sx={{ width: 80, height: 80, m: 2 }}>L</Avatar>
          <Box
            sx={{
              m: 2,
              alignContent: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography sx={{ fontSize: 30, fontWeight: "bold" }}>
              {profileData?.name}
            </Typography>
            <Typography sx={{ fontSize: 15 }}>{profileData?.email}</Typography>
          </Box>
          <IconButton
            size="medium"
            sx={{ position: "absolute", top: 10, right: 10 }}
          >
            <EditIcon onClick={handleEditProfile} />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 2 }}>
          <Typography sx={{ fontSize: 20, fontWeight: "bold", mb: 2 }}>
            Personal Information
          </Typography>
          <Typography>Name : {profileData?.name}</Typography>
          <Typography>Email : {profileData?.email}</Typography>
          <Typography>Phone No : {profileData?.phone}</Typography>
        </Box>
      </Card>

      <EditProfile
        editProfile={editProfile}
        handleEditProfile={handleEditProfile}
        handleEditProfileData={handleEditProfileData}
      />
    </>
  );
};
