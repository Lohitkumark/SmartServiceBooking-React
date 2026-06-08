import React, { useEffect, useState } from "react";
import { MainLayout } from "../../layouts/MainLayout";
import { ProfileHeader } from "./ProfileHeader";
import { SavedAddresses } from "./SavedAddresses";
import { UserService } from "../../services/UserServices";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../../redux/Slices/profileSlice";
import Box from "@mui/material/Box";
import { useLocation } from "react-router-dom";

export const Profile = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const profileData = useSelector((state) => {
    return state?.profile?.profile;
  });

  const handleEditProfileData = (data) => {
    //setProfileData(data);
    dispatch(setProfile(data));
  };

  return (
    <Box>
      <ProfileHeader
        profileData={profileData}
        handleEditProfileData={handleEditProfileData}
      />
      {location.pathname === "/customer/profile" && <SavedAddresses />}
    </Box>
  );
};
