import React from "react";
import { Route } from "react-router-dom";
import { CustomerLayout } from "../layouts/CustomerLayout";
import { Profile } from "../components/profile/Profile";
import { ROUTES } from "./RouteConstants";
import { Dashboard } from "../pages/customer/dashboard/Dashboard";
import { Services } from "../pages/customer/Services/Services";
import { Bookings } from "../pages/customer/Bookings/Bookings";
import { Settings } from "../components/common/settings/Settings";

export const CustomerRoutes = (
  <>
    <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />,
    <Route path={ROUTES.PROFILE} element={<Profile />} />;
    <Route path={ROUTES.SERVICES} element={<Services />} />;
    <Route path={ROUTES.BOOKINGS} element={<Bookings />} />;
    <Route path={ROUTES.SETTINGS} element={<Settings />} />;
  </>
);
