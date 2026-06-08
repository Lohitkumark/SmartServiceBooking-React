import React from "react";
import { Routes, Route } from "react-router-dom";
import { CustomerLayout } from "../layouts/CustomerLayout";
import { ProtectedRoutes } from "./ProtectedRoutes";
import { AdminLayout } from "../layouts/AdminLayout";
import { Register } from "../pages/auth/Register";
import { Login } from "../pages/auth/Login";
import { ForgotPassword } from "../pages/auth/ForgotPassword";
import { ROUTES } from "./RouteConstants";
import { CustomerRoutes } from "./CustomerRoutes";
import { AdminRoutes } from "./AdminRoutes";
import { NotFound } from "../components/common/NotFound";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path="*" element={<NotFound />} />

      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoutes allowedRoles={["customer"]}>
            <CustomerLayout />
          </ProtectedRoutes>
        }
      >
        {CustomerRoutes}
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoutes allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoutes>
        }
      >
        {AdminRoutes}
      </Route>
    </Routes>
  );
};
