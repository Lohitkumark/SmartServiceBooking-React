import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
  Button,
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { loginThunk } from "../features/auth/authThunk";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email")
    .required("eEmail is required"),

  password: Yup.string()
    .min(6, "Password must be atleast 6 charactors")
    .required("Password is required"),
});

export const Login = () => {

    const dispatch = useAppDispatch();

    const { loading, error} = useAppSelector(
        (state) => state.auth
    )


  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
        try {
             await dispatch(loginThunk(values)).unwrap();
        } catch (error) {
            console.log("login failed", error)
        }
     
    },
  });

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 10 }}>
        <Typography variant="h4" sx={{ textAlign: "center", mb: 3 }}>
          Login
        </Typography>

        <Box component="form" onSubmit={formik.handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            margin="normal"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />
          {error && (
            <Typography color="error" sx={{mt : 2}}>{error}</Typography>
          )}
          <Button fullWidth type="submit" variant="contained" sx={{ mt: 3 }} disabled ={!formik.dirty || loading}>
            {" "}
            {loading ? "Loading..." : "Login"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};
