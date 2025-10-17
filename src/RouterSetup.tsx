import React from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/home/Home";

import Signup from "./pages/auth/Signup";
import Signin from "./pages/auth/Signin";
import AdminLayout from "./pages/admin/Adminlayout";
import Admin from "./pages/admin/Admin";

export default function RouterSetup() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route
        path="/admin"
        element={
          <AdminLayout>
            <Admin />
          </AdminLayout>
        }
      ></Route>
      <Route path="/signup" element={<Signup />}></Route>
      <Route path="/signin" element={<Signin />}></Route>
    </Routes>
  );
}
