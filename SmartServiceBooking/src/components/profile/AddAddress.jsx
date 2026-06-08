import Button from "@mui/material/Button";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { Field, Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import * as Yup from "yup";
import TextField from "@mui/material/TextField";
import { UserService } from "../../services/UserServices";
import { Loader } from "../common/Loader";

export const AddAddress = ({
  open,
  getuserAddresses,
  handleAddressDialog,
  selectedAddress,
}) => {
  const initialValues = {
    addressType: selectedAddress?.addressType || "",
    addressLine1: selectedAddress?.addressLine1 || "",
    addressLine2: selectedAddress?.addressLine2 || "",
    state: selectedAddress?.state || "",
    city: selectedAddress?.city || "",
    pincode: selectedAddress?.pincode || "",
    landMark: selectedAddress?.landMark || "",
  };

  const handleSubmit = async (values, actions) => {
    var address = {
      addressType: values.addressType,
      addressLine1: values.addressLine1,
      addressLine2: values.addressLine2,
      state: values.state,
      city: values.city,
      pincode: values.pincode,
      landMark: values.landMark,
    };
    console.log(selectedAddress);

    try {
      let res = null;
      if (selectedAddress?.id) {
        res = await UserService.editAddress(address, selectedAddress.id);
      } else {
        res = await UserService.addAddress(address);
      }

      if (res?.data) {
        handleAddressDialog();
        getuserAddresses();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const validationSchema = Yup.object().shape({
    addressType: Yup.string().required("Address type is required"),
    addressLine1: Yup.string().required("addressLine1 is required"),
    addressLine2: Yup.string().required("addressLine2 is required"),
    state: Yup.string().required("state is required"),
    city: Yup.string().required("city is required"),
    pincode: Yup.string().required("pincode is required").max(6),
    landMark: Yup.string().required("landmark is required"),
  });
  console.log(initialValues);

  return (
    <>
      <Dialog open={open} onClose={handleAddressDialog} maxWidth="xs">
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          <Typography sx={{ fontWeight: "bold" }}>
            {selectedAddress ? "Edit Address" : "Add Address"}
          </Typography>
        </DialogTitle>
        <IconButton
          onClick={handleAddressDialog}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Formik
            initialValues={initialValues}
            enableReinitialize={true}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {(props) => (
              <Form onSubmit={props.handleSubmit}>
                <Field
                  as={TextField}
                  label="Address Type"
                  name="addressType"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={
                    props.touched.addressType &&
                    Boolean(props.errors.addressType)
                  }
                  helperText={
                    props.touched.addressType && props.errors.addressType
                  }
                />
                <Field
                  as={TextField}
                  label="Address Line1"
                  name="addressLine1"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={
                    props.touched.addressLine1 &&
                    Boolean(props.errors.addressLine1)
                  }
                  helperText={
                    props.touched.addressLine1 && props.errors.addressLine1
                  }
                />
                <Field
                  as={TextField}
                  label="Address Line2"
                  name="addressLine2"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={
                    props.touched.addressLine2 &&
                    Boolean(props.errors.addressLine2)
                  }
                  helperText={
                    props.touched.addressLine2 && props.errors.addressLine2
                  }
                />
                <Field
                  as={TextField}
                  label="LandMark"
                  name="landMark"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={
                    props.touched.landMark && Boolean(props.errors.landMark)
                  }
                  helperText={props.touched.landMark && props.errors.landMark}
                />
                <Field
                  as={TextField}
                  label="City"
                  name="city"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={props.touched.city && Boolean(props.errors.city)}
                  helperText={props.touched.city && props.errors.city}
                />
                <Field
                  as={TextField}
                  label="State"
                  name="state"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={props.touched.state && Boolean(props.errors.state)}
                  helperText={props.touched.state && props.errors.state}
                />
                <Field
                  as={TextField}
                  label="Pincode"
                  name="pincode"
                  fullWidth
                  size="small"
                  sx={{ mb: 2, width: "400px" }}
                  error={props.touched.pincode && Boolean(props.errors.pincode)}
                  helperText={props.touched.pincode && props.errors.pincode}
                />
                <DialogActions sx={{ p: 0 }}>
                  <Button variant="contained" type="submit">
                    Save changes
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>
    </>
  );
};
