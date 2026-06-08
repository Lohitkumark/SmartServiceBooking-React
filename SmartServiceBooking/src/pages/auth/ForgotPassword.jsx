import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import Paper from "@mui/material/Paper";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Field, Form, Formik, validateYupSchema } from "formik";
import React, { useState } from "react";
import PasswordIcon from "@mui/icons-material/Password";
import * as Yup from "yup";
import TextField from "@mui/material/TextField";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import { authService } from "../../services/AuthService";
import { api } from "../../api/Axios";

export const ForgotPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  console.log(user);

  const initialValues = {
    email: "",
    newPassword: "",
    confirmPassword: "",
  };
  const validationSchema = Yup.object().shape({
    email: Yup.string().required("Email is required").email("Invalid Email"),
    newPassword: Yup.string().when([], {
      is: () => Boolean(user?.email),

      then: () => Yup.string().required("Password is required"),

      otherwise: () => Yup.string(),
    }),
    confirmPassword: Yup.string().when([], {
      is: () => Boolean(user?.email),

      then: () =>
        Yup.string()
          .oneOf([Yup.ref("newPassword")], "Passwords must match")
          .required("confirmPassword is required"),

      otherwise: () => Yup.string(),
    }),
  });

  const handleSubmit = async (values, actions) => {
    console.log(values);
    const forgotPasswordData = {
      email: values?.email,
      newPassword: values?.newPassword,
      confirmPassword: values?.confirmPassword,
    };
    if (values?.newPassword) {
      try {
        const res = await authService.forgotPassword(forgotPasswordData);

        if (res?.data) {
          navigate("/login");
          actions.resetForm();
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      try {
        const res = await api.get(`auth/userByEmail?email=${values?.email}`);
        setUser(res?.data);
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword((show) => !show);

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
              <PasswordIcon fontSize="large" />
            </Avatar>
          </Box>
          <Typography
            variant="h1"
            variant="h4"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}
          >
            Forgot Password
          </Typography>

          <Box sx={{ m: 2 }}>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {(props) => (
                <Form onSubmit={props.handleSubmit}>
                  {!user?.email ? (
                    <Box>
                      <Field
                        as={TextField}
                        label="Email"
                        name="email"
                        fullWidth
                        size="small"
                        sx={{ mb: 2, width: "400px" }}
                        helperText={props.errors.email}
                      />
                      <Button
                        variant="contained"
                        type="submit"
                        fullWidth
                        sx={{ mb: 2 }}
                        disabled={!props.isValid || props.isSubmitting}
                      >
                        Submit
                      </Button>
                      <Box sx={{ pb: 2 }}>
                        <Link to="/login">Sign In?</Link>
                      </Box>
                    </Box>
                  ) : (
                    <Box>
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
                          name="newPassword"
                          size="small"
                          fullWidth
                          error={
                            props.touched.newPassword &&
                            Boolean(props.errors.newPassword)
                          }
                          helperText={
                            props.touched.newPassword &&
                            props.errors.newPassword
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
                      <Button
                        variant="contained"
                        type="submit"
                        fullWidth
                        sx={{ mb: 2 }}
                        disabled={!props.isValid || props.isSubmitting}
                      >
                        Submit
                      </Button>
                      <Box sx={{ pb: 2 }}>
                        <Link onClick={() => setUser({})}>Re-Enter Email?</Link>
                      </Box>
                    </Box>
                  )}
                </Form>
              )}
            </Formik>
          </Box>
        </Paper>
      </Container>
    </CssBaseline>
  );
};
