import React from "react";
import { Route, Routes } from "react-router";
// import Home from "./pages/home/Home";

import Signup from "./pages/auth/user/Signup";
import Signin from "./pages/auth/user/Signin";

// import Admin from "./pages/admin/Admin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminSignin from "./pages/auth/admin/AdminSignin";
import UsersManagement from "./pages/admin/UsersManagement";
import CatagoryManagement from "./pages/admin/CategoryManagement";
import UserLayout from "./pages/user/UserLayout";
import UserInformation from "./pages/user/Information";
import UserMonthlyCategory from "./pages/user/Category";
import UserHistory from "./pages/user/History";
import AdminDashboard from "./pages/admin/AdminDashboard";

export default function RouterSetup() {
  return (
    <Routes>
      {/* --- user routes --- */}
      <Route path="/" element={<UserLayout />}>
        <Route path="/" element={<UserInformation />} />
      </Route>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/user" element={<UserLayout />}>
        <Route path="information" element={<UserInformation />} />
        <Route path="category" element={<UserMonthlyCategory />} />
        <Route path="history" element={<UserHistory />} />
      </Route>

      {/* --- admin routes --- */}
      <Route path="/admin/signin" element={<AdminSignin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<UsersManagement />} />
        <Route path="category" element={<CatagoryManagement />} />
      </Route>
    </Routes>
  );
}
