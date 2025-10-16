/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
import { Input, Button, Typography, Spin, Card } from "antd";
// import axios from "axios";
import React, { useState, type FormEvent } from "react";
import "./Signup.css";
import { Apis } from "../../apis";
import backgroundImage from "../../assets/images/background_image.png";

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function signUpHandle(e: FormEvent) {
    e.preventDefault();

    if (loading) {
      return;
    }

    setSuccess(false);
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
      console.log("Người dùng " + result.fullName + " đã đăng ký thành công");
      window.location.href = "signin";
      setSuccess(true);
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  }

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Card
        style={{
          width: 448,
          borderRadius: 12,
          textAlign: "center",
          boxShadow: "0 0 10px rgba(0,0,0,0.15)",
        }}
      >
        <Typography.Title
          level={3}
          style={{ marginBottom: 15, color: "#000", fontWeight: 600 }}
        >
          Sign Up
        </Typography.Title>

        {success && (
          <Typography.Text
            style={{
              display: "block",
              color: "green",
              fontWeight: 500,
              marginBottom: 10,
              padding: "5px",
            }}
          >
            Sign Up Successfully
          </Typography.Text>
        )}

        <form onSubmit={signUpHandle}>
          <Input
            type="text"
            name="fullName"
            placeholder="Username here ..."
            required
            style={{
              height: 42,
              width: 400,
              marginBottom: 8,
              borderColor: !success ? "#FF0004" : "#ccc",
            }}
          />
          {!success && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              Please enter your username ...
            </Typography.Text>
          )}

          <Input
            type="email"
            name="email"
            placeholder="Email here ..."
            required
            style={{
              height: 42,
              width: 400,
              marginBottom: 8,
              borderColor: !success ? "#FF0004" : "#ccc",
            }}
          />
          {!success && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              Please enter your email ...
            </Typography.Text>
          )}

          <Input.Password
            name="password"
            placeholder="Password here ..."
            required
            style={{
              height: 42,
              width: 400,
              marginBottom: 8,
              borderColor: !success ? "#FF0004" : "#ccc",
            }}
          />
          {!success && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              Please enter your password ...
            </Typography.Text>
          )}

          <Input.Password
            name="confirmPassword"
            placeholder="Confirm password here ..."
            required
            style={{
              height: 42,
              width: 400,
              marginBottom: 8,
              borderColor: !success ? "#FF0004" : "#ccc",
            }}
          />
          {!success && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              Please enter your confirm password ...
            </Typography.Text>
          )}

          <Button
            htmlType="submit"
            type="primary"
            style={{
              width: "100%",
              backgroundColor: "#16a34a",
              borderColor: "#16a34a",
              borderRadius: 5,
              fontWeight: 500,
              height: 40,
            }}
          >
            {loading ? <Spin /> : "Sign Up"}
          </Button>
        </form>

        <Typography.Text
          style={{
            display: "block",
            marginTop: 15,
            fontSize: 13,
          }}
        >
          You have account?{" "}
          <a
            href="/signin"
            style={{ color: "#1677ff", textDecoration: "none" }}
          >
            Sign In
          </a>
        </Typography.Text>
      </Card>
    </div>
  );
}
