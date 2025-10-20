/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
import { Input, Button, Typography, Spin, Card } from "antd";
// import axios from "axios";
import React, { useState, type FormEvent } from "react";
import "./Signup.css";
import { Apis } from "../../../apis";
import backgroundImage from "../../../assets/images/background_image.png";

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  //Validation states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Error states
  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  let data = {
    fullName: fullName,
    email: email,
    password: password,
  };

  // Real-time validation
  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "Please enter your email ...";
    if (!regex.test(value)) return "Invalid email format!";
    return "";
  };

  const validatePassword = (value: string) => {
    if (!value) return "Please enter your password ...";
    if (value.length < 6) return "Password must be at least 6 characters!";
    return "";
  };

  // Handle input changes (real-time)
  const handleChange = (field: string, value: string) => {
    if (field === "fullName") setFullName(value);
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
    if (field === "confirmPassword") setConfirmPassword(value);

    setErrors((prev) => ({
      ...prev,
      [field]:
        field === "email"
          ? validateEmail(value)
          : field === "password"
          ? validatePassword(value)
          : value
          ? ""
          : `Please enter your ${
              field === "fullName" ? "username" : "confirm password"
            } ...`,
    }));
  };

  async function signUpHandle(e: FormEvent) {
    e.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    const newErrors: any = {
      fullName: fullName ? "" : "Please enter your username ...",
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: confirmPassword
        ? ""
        : "Please enter your confirm password ...",
    };

    if (confirmPassword != password) {
      newErrors.confirmPassword = "Passwords do not match!";
    }
    setErrors(newErrors);

    // Nếu có lỗi => dừng
    if (Object.values(newErrors).some((msg) => msg !== "")) {
      setLoading(false);
      return;
    }

    try {
      let result = await Apis.user.signUp(data);
      console.log("User " + result.fullName + " registered successfully!");
      setSuccess(true);
      window.location.href = "signin";
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        email: "Email already exists!",
      }));
      console.log(err.message);
    }
    setLoading(false);
  }

  const getInputStyle = (field: string) => ({
    height: 42,
    width: 400,
    marginBottom: 8,
    borderColor: errors[field as keyof typeof errors] ? "#FF0004" : "#ccc",
    color: errors[field as keyof typeof errors] ? "#FF0004" : "#000",
  });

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
            name="fullName"
            placeholder="Username here ..."
            value={fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            className={errors.fullName ? "input-error" : ""}
            style={{
              ...getInputStyle("fullName"),
            }}
          />
          {errors.fullName && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              {errors.fullName}
            </Typography.Text>
          )}

          <Input
            name="email"
            placeholder="Email here ..."
            value={email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "input-error" : ""}
            style={{
              ...getInputStyle("email"),
            }}
          />
          {errors.email && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              {errors.email}
            </Typography.Text>
          )}

          <Input.Password
            name="password"
            placeholder="Password here ..."
            value={password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={errors.password ? "input-error" : ""}
            style={{
              ...getInputStyle("password"),
            }}
          />
          {errors.password && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              {errors.password}
            </Typography.Text>
          )}

          <Input.Password
            name="confirmPassword"
            placeholder="Confirm password here ..."
            value={confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            className={errors.confirmPassword ? "input-error" : ""}
            style={{
              ...getInputStyle("confirmPassword"),
            }}
          />
          {errors.confirmPassword && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              {errors.confirmPassword}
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
