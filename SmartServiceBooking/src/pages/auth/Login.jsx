import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import { Navbar } from "../../components/common/Navbar";
import Toolbar from "@mui/material/Toolbar";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import axios from "axios";
import AppBar from "@mui/material/AppBar";
import LoginIcon from "@mui/icons-material/Login";
import Avatar from "@mui/material/Avatar";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import ErrorIcon from "@mui/icons-material/Error";
import { authService } from "../../services/AuthService";
import { useDispatch } from "react-redux";
import { setCredential } from "../../redux/Slices/authSlice";
import { UserService } from "../../services/UserServices";
import { setProfile } from "../../redux/Slices/profileSlice";
import { ROUTES } from "../../routes/RouteConstants";

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const initialValues = {
    email: "",
    password: "",
    rememberMe: false,
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .required("Please Enter Email")
      .email("Entered email or password are wrong"),
    password: Yup.string().required("Please Enter Password"),
  });

  const handleSubmit = async (values, actions) => {
    const loginData = {
      email: values.email,
      password: values.password,
    };
    try {
      const res = await authService.loginUser(loginData);

      if (res?.data) {
        actions.resetForm();

        dispatch(setCredential(res?.data));

        const token = JSON.stringify(res?.data?.token);
        localStorage.setItem("authToken", token);

        const profileRes = await UserService.getUserPofile();

        if (profileRes?.data) {
          dispatch(setProfile(profileRes?.data));
        }

        const role = res?.data?.role?.toLowerCase();

        if (role === "admin") {
          navigate("/admin");
        } else if (role === "customer") {
          navigate(ROUTES.CUSTOMER);
        }
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  return (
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
              sx={{ width: "50px", height: "50px", backgroundColor: "#1e293b" }}
            >
              <LoginIcon fontSize="large" />
            </Avatar>
          </Box>
          <Typography
            variant="h1"
            variant="h4"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}
          >
            Sign In
          </Typography>
          <Box sx={{ m: 2 }}>
            <Formik
              initialValues={initialValues}
              onSubmit={handleSubmit}
              validationSchema={validationSchema}
            >
              {(props) => (
                <Form onSubmit={props.handleSubmit}>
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
                      fullWidth
                      size="small"
                      error={
                        props.touched.password && Boolean(props.errors.password)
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
                  <Field
                    as={FormControlLabel}
                    control={<Checkbox />}
                    label="Remember Me?"
                    name="rememberMe"
                  />
                  <Button
                    variant="contained"
                    type="submit"
                    fullWidth
                    sx={{ mb: 2, width: "400px" }}
                    disabled={!props.isValid || props.isSubmitting}
                  >
                    Login
                  </Button>
                </Form>
              )}
            </Formik>
            <Grid container sx={{ justifyContent: "space-between", pb: 2 }}>
              <Link to="/forgotPasssword">Forgot Password?</Link>
              <Link to="/register">Don't Have Account? Sign up</Link>
            </Grid>
          </Box>
        </Paper>
      </Container>
    </CssBaseline>
  );
};
