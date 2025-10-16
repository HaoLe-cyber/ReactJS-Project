import React from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import Admin from "./pages/admin/Admin";
import Signup from "./pages/auth/Signup";
import Signin from "./pages/auth/Signin";

export default function RouterSetup() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/admin" element={<Admin />}></Route>
      <Route path="/signup" element={<Signup />}></Route>
      <Route path="/signin" element={<Signin />}></Route>
    </Routes>
  );
}
