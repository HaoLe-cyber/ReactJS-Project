import React from "react";
import { Route, Routes } from "react-router";
import Home from "./Home";

export default function RouterSetup() {
  return (
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
    </Routes>
  );
}
