import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Formik, Form, Field } from "formik";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import Avatar from "@mui/material/Avatar";
import axios from "axios";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { authService } from "../../services/AuthService";

export const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    phoneNo: "",
    role: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),

    phoneNo: Yup.string().required("Phone number is required"),

    role: Yup.string().required("Role is required"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (values, actions) => {
    const registerData = {
      name: values?.name,
      email: values?.email,
      phone: values?.phoneNo,
      role: values?.role,
      password: values?.password,
      confirmPassword: values?.confirmPassword,
    };

    try {
      const res = await authService.registerUser(registerData);

      if (res?.data) {
        actions.resetForm();
        navigate("/");
      }
    } catch (error) {}
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword((show) => !show);

  return (
    <>
      <CssBaseline>
        <Container sx={{ width: "480px" }}>
          <AppBar position="fixed">
            <Toolbar>
              <Typography variant="h5">Smart Service</Typography>
            </Toolbar>
          </AppBar>
          <Toolbar />
          <Paper elevation={10} sx={{ mt: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
              <Avatar
                sx={{
                  width: "50px",
                  height: "50px",
                  backgroundColor: "#1e293b",
                }}
              >
                <AppRegistrationIcon fontSize="large" />
              </Avatar>
            </Box>
            <Typography
              variant="h1"
              variant="h4"
              sx={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}
            >
              Sign Up
            </Typography>
            <Box sx={{ m: 2 }}>
              <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
              >
                {(props) => (
                  <Form onSubmit={props.handleSubmit}>
                    {/* <Grid container sx={{ justifyContent: "space-between" }}> */}
                    <Field
                      as={TextField}
                      label="Full Name"
                      name="name"
                      size="small"
                      fullWidth
                      sx={{ mb: 2, width: "400px" }}
                      error={props.touched.name && Boolean(props.errors.name)}
                      helperText={props.touched.name && props.errors.name}
                    />
                    <Field
                      as={TextField}
                      label="Email"
                      name="email"
                      fullWidth
                      size="small"
                      sx={{ mb: 2, width: "400px" }}
                      error={props.touched.email && Boolean(props.errors.email)}
                      helperText={props.touched.email && props.errors.email}
                    />
                    {/* </Grid>
                    <Grid container sx={{ justifyContent: "space-between" }}> */}
                    <Field
                      as={TextField}
                      label="Phone No"
                      name="phoneNo"
                      fullWidth
                      size="small"
                      sx={{ mb: 2, width: "400px" }}
                      error={
                        props.touched.phoneNo && Boolean(props.errors.phoneNo)
                      }
                      helperText={props.touched.phoneNo && props.errors.phoneNo}
                    />
                    <FormControl
                      fullWidth
                      size="small"
                      sx={{ mb: 2, width: "400px" }}
                      error={props.touched.role && Boolean(props.errors.role)}
                    >
                      <InputLabel id="role-label">Role</InputLabel>

                      <Field
                        as={Select}
                        labelId="role-label"
                        id="role"
                        name="role"
                        label="Role"
                        value={props.values.role}
                      >
                        <MenuItem value="Admin">Admin</MenuItem>

                        <MenuItem value="Customer">Customer</MenuItem>

                        <MenuItem value="Provider">Provider</MenuItem>
                      </Field>
                      <FormHelperText>
                        {props.touched.role && props.errors.role}
                      </FormHelperText>
                    </FormControl>
                    {/* </Grid>
                    <Grid container sx={{ justifyContent: "space-between" }}> */}
                    <Box
                      sx={{
                        display: "flex",
                        position: "relative",
                        alignItems: "center",
                        gap: 1,
                        width: "400px",
                        mb: 2,
                      }}
                    >
                      <Field
                        as={TextField}
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        size="small"
                        fullWidth
                        error={
                          props.touched.password &&
                          Boolean(props.errors.password)
                        }
                        helperText={
                          props.touched.password && props.errors.password
                        }
                      />
                      <IconButton
                        sx={{ position: "absolute", right: 5, top: 0 }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        position: "relative",
                        alignItems: "center",
                        gap: 1,
                        width: "400px",
                        mb: 2,
                      }}
                    >
                      <Field
                        as={TextField}
                        label="Confirm Password"
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        size="small"
                        fullWidth
                        error={
                          props.touched.confirmPassword &&
                          Boolean(props.errors.confirmPassword)
                        }
                        helperText={
                          props.touched.confirmPassword &&
                          props.errors.confirmPassword
                        }
                      />
                      <IconButton
                        sx={{ position: "absolute", right: 5, top: 0 }}
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </Box>
                    {/* </Grid> */}
                    <Button
                      variant="contained"
                      type="submit"
                      fullWidth
                      sx={{ mb: 2 }}
                      disabled={!props.isValid || props.isSubmitting}
                    >
                      Register
                    </Button>
                  </Form>
                )}
              </Formik>
              <Grid container sx={{ justifyContent: "space-between", pb: 2 }}>
                <Link to="/login">Already have an Account? Sign In</Link>
              </Grid>
            </Box>
          </Paper>
        </Container>
      </CssBaseline>
    </>
  );
};
