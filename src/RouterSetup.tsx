import React from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/home/Home";

import Signup from "./pages/auth/user/Signup";
import Signin from "./pages/auth/user/Signin";

// import Admin from "./pages/admin/Admin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminSignin from "./pages/auth/admin/AdminSignin";
import UsersManagement from "./pages/admin/UsersManagement";
import CatagoryManagement from "./pages/admin/CatagoryManagement";

export default function RouterSetup() {
  return (
    // <Routes>
    //   <Route path="/" element={<Home />}></Route>
    //   <Route path="/admin" element={<AdminLayout children={undefined} />}>
    //     {/* <Route index element={<AdminDashboard />} /> */}
    //     <Route path="users" element={<UsersManagement />} />
    //     {/* <Route path="category" element={<AdminCategory />} /> */}
    //   </Route>
    //   <Route path="/signup" element={<Signup />}></Route>
    //   <Route path="/signin" element={<Signin />}></Route>
    //   <Route path="/adminsignin" element={<AdminSignin />}></Route>
    // </Routes>

    <Routes>
      {/* --- user routes --- */}
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />

      {/* --- admin routes --- */}
      <Route path="/admin/signin" element={<AdminSignin />} />
      <Route path="/admin" element={<AdminLayout />}>
        {/* <Route index element={<AdminDashboard />} /> */}
        <Route path="users" element={<UsersManagement />} />
        <Route path="category" element={<CatagoryManagement />} />
      </Route>
    </Routes>
  );
}
