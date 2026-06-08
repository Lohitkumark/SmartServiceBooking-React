import React from "react";
import { Route } from "react-router-dom";
import { Profile } from "../components/profile/Profile";
import { AdminLayout } from "../layouts/AdminLayout";
import { ROUTES } from "./RouteConstants";
import { Category } from "../pages/admin/Category";

export const AdminRoutes = (
  <>
    <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />,
    <Route path={ROUTES.CATEGORY} element={<Category />} />,
    <Route path={ROUTES.PROFILE} element={<Profile />} />;
    <Route path={ROUTES.SERVICES} element={<Services />} />;
    <Route path={ROUTES.BOOKINGS} element={<Bookings />} />;
    <Route path={ROUTES.SETTINGS} element={<Settings />} />;
  </>
);

