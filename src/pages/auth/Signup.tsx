/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
import { Spin } from "antd";
// import axios from "axios";
import React, { useState, type FormEvent } from "react";
import "./Signup.css";
import { Apis } from "../../apis";
// import { UserApi } from "../../apis/core/user.api";

export default function Signup() {
  const [loading, setLoading] = useState(false);

  async function signUpHandle(e: FormEvent) {
    e.preventDefault();

    if (loading) {
      return;
    }

    let data = {
      fullName: (e.target as any).fullName.value,
      email: (e.target as any).email.value,
      password: (e.target as any).password.value,
      confirmPassword: (e.target as any).confirmPassword.value,
    };

    console.log("da vao", data);
    setLoading(true);

    try {
      if (data.confirmPassword != data.password) {
        alert("Mat khau khong khop!!!");
        setLoading(false);
        return;
      }

      let result = await Apis.user.signUp(data);
      alert("Người dùng " + result.fullName + " đã đăng ký thành công");
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  }

  return (
    <div>
      <h1>Sign Up</h1>
      <form
        onSubmit={(e) => {
          signUpHandle(e);
        }}
      >
        <input
          type="text"
          placeholder="Username here..."
          name="fullName"
          required
        />
        <input type="email" placeholder="email" name="email" required />
        <input
          type="password"
          placeholder="Password here..."
          name="password"
          required
        />
        <input
          type="password"
          placeholder="Confirm password here..."
          name="confirmPassword"
          required
        />
        <button className="signUp-btn">
          Sign Up
          <div className="btn-loading">{loading && <Spin />}</div>
        </button>
      </form>
    </div>
  );
}
