import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import React from "react";
import Button from "@mui/material/Button";
import { Field, Form, Formik } from "formik";
import TextField from "@mui/material/TextField";
import * as Yup from "yup";
import Typography from "@mui/material/Typography";
import { UserService } from "../../services/UserServices";
import { useSelector } from "react-redux";

export const EditProfile = ({
  editProfile,
  handleEditProfile,
  handleEditProfileData,
}) => {
  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1),
    },
  }));

  const profileData = useSelector((state) => {
    return state?.profile?.profile;
  });

  const initialValues = {
    name: profileData?.name || "",
    phone: profileData?.phone || "",
  };

  const handleSubmit = async (values, actions) => {
    const editProfileData = {
      name: values?.name,
      phone: values?.phone,
    };

    try {
      await UserService.editUserPofile(editProfileData);
      const res = await UserService.getUserPofile();
      if (res?.data) {
        handleEditProfileData(res?.data);
      }
      handleEditProfile();
    } catch (error) {
      console.log(error);
    }
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Please Enter Name"),
    phone: Yup.string().required("Please Enter Phone"),
  });

  return (
    <>
      <BootstrapDialog
        onClose={handleEditProfile}
        aria-labelledby="customized-dialog-title"
        open={editProfile}
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          <Typography sx={{ fontWeight: "bold" }}>Edit Profile</Typography>
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleEditProfile}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {(props) => (
              <Form onSubmit={props.handleSubmit}>
                <Field
                  as={TextField}
                  label="Name"
                  name="name"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={props.touched.name && Boolean(props.errors.name)}
                  helperText={props.touched.name && props.errors.name}
                />
                <Field
                  as={TextField}
                  label="Phone"
                  name="phone"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={props.touched.phone && Boolean(props.errors.phone)}
                  helperText={props.touched.phone && props.errors.phone}
                />
                <DialogActions>
                  <Button autoFocus variant="contained" type="submit">
                    Save changes
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </BootstrapDialog>
    </>
  );
};

export default EditProfile;
