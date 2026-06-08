import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import React, { useState, useEffect } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleOutlineOutlinedIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import { AddAddress } from "./AddAddress";
import { UserService } from "../../services/userServices";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import DialogContentText from "@mui/material/DialogContentText";
import { useDispatch, useSelector } from "react-redux";
import { setAddresses } from "../../redux/Slices/profileSlice";

export const SavedAddresses = () => {
  const [open, setOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [openAlert, setOpenAlert] = useState(false);
  const [address, setAddress] = useState(null);

  const dispatch = useDispatch();

  const addresses = useSelector((state) => {
    return state?.profile?.addresses;
  });

  const getuserAddresses = async () => {
    try {
      const res = await UserService.getUserAddresses();
      if (res?.data) {
        dispatch(setAddresses(res.data));
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getuserAddresses();
  }, []);

  const handleAddressDialog = () => {
    setOpen(!open);
  };

  const handleEditAddressDialog = () => {
    setEditOpen(!editOpen);
  };

  const handleRenderAlert = (id) => {
    setSelectedAddress(id);
    setOpenAlert(true);
  };

  const handleClose = () => {
    setOpenAlert(!openAlert);
  };

  const handleDelete = async () => {
    try {
      const res = await UserService.deleteAddress(selectedAddress);
      if (res?.data) {
        handleClose();
        getuserAddresses();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditAddress = async (id) => {
    const result = addresses?.find((x) => x.id === id);
    setAddress(result);
    setOpen(true);
  };

  const handleAddAddress = () => {
    setAddress({});
    setOpen(true);
  };

  return (
    <>
      <Card
        sx={{
          mb: 2,
        }}
      >
        <Typography sx={{ m: 2, fontSize: 20, fontWeight: "bold" }}>
          Addresses
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(250px, 100%), 1fr))",
            gap: 2,
          }}
        >
          <Card
            sx={{
              m: 2,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "action.selected",
              "&:hover": {
                backgroundColor: "#adabab",
                cursor: "pointer",
              },
              p: 2,
            }}
          >
            <IconButton onClick={handleAddAddress}>
              <AddCircleOutlineOutlinedIcon
                sx={{ color: "green", fontSize: 30 }}
              />
            </IconButton>
            <Typography>Add Address</Typography>
          </Card>
          {addresses?.map((address) => {
            return (
              <Card
                key={address.id}
                sx={{
                  m: 2,
                  p: 2,
                  backgroundColor: "action.selected",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: 20,
                        mb: 1,
                      }}
                    >
                      {address.addressType}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <IconButton>
                        <EditIcon
                          onClick={() => handleEditAddress(address?.id)}
                          sx={{
                            color: "green",
                          }}
                        />
                      </IconButton>

                      <IconButton>
                        <DeleteIcon
                          onClick={() => handleRenderAlert(address?.id)}
                          sx={{
                            color: "red",
                          }}
                        />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography>{address.addressLine1}</Typography>

                  <Typography>{address.addressLine2}</Typography>

                  <Typography>{address.landMark}</Typography>

                  <Typography>
                    {address.city}, {address.state}
                  </Typography>

                  <Typography>{address.pincode}</Typography>
                </Box>
              </Card>
            );
          })}
        </Box>
        <Dialog
          open={openAlert}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          role="alertdialog"
        >
          <DialogTitle id="alert-dialog-title">{"Delete Address?"}</DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Are you sure, you want to delete this address?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} autoFocus>
              Disagree
            </Button>
            <Button onClick={handleDelete}>Agree</Button>
          </DialogActions>
        </Dialog>
      </Card>
      {open && address && (
        <AddAddress
          open={open}
          getuserAddresses={getuserAddresses}
          handleAddressDialog={handleAddressDialog}
          selectedAddress={address}
        />
      )}
    </>
  );
};
