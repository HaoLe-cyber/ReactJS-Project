/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input, Button, Typography, Spin, Card, Checkbox } from "antd";
import React, { useEffect, useState, type FormEvent } from "react";
import "./AdminSignin.css";
import { Apis } from "../../../apis";

export default function AdminSignin() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [generalError, setGeneralError] = useState("");

  useEffect(() => {
    function checkLoggedUser() {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        window.location.href = "/signin";
      } else {
        window.location.href = "/";
      }
    }
    checkLoggedUser();
  }, []);

  // Validation states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // Error states
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  let data = {
    email: email,
    password: password,
  };

  // Validation
  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "Please enter your email ...";
    if (!regex.test(value)) return "Invalid email format!";
    return "";
  };

  const validatePassword = (value: string) => {
    if (!value) return "Please enter your password ...";
    return "";
  };

  // Handle real-time input
  const handleChange = (field: string, value: string) => {
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);

    setErrors((prev) => ({
      ...prev,
      [field]:
        field === "email"
          ? validateEmail(value)
          : field === "password"
          ? validatePassword(value)
          : value,
    }));
  };

  async function signInHandle(e: FormEvent) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setSuccess(false);
    setGeneralError("");

    const newErrors: any = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some((msg) => msg !== "")) {
      setLoading(false);
      return;
    }

    try {
      let result = await Apis.user.signIn(data);
      console.log("Admin " + result.email + " logged in");
      localStorage.setItem("user", JSON.stringify(result));
      setSuccess(true);

      if (!result.isAdmin) {
        window.location.href = "/";
      } else {
        window.location.href = "/admin/dashboard";
      }
    } catch (err: any) {
      const message =
        err.message === "Incorrect account or password"
          ? "Incorrect account or password"
          : err.message === "Your account blocked!"
          ? "Your account blocked!, Please contact admin"
          : "Login failed. Please try again.";

      setGeneralError(message);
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
        backgroundColor: "#F5F6FA",
      }}
    >
      <Card
        style={{
          width: 448,
          borderRadius: 12,
          textAlign: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          paddingTop: 35,
          paddingBottom: 35,
        }}
      >
        {/* Title */}
        <Typography.Title
          level={3}
          style={{
            marginBottom: 4,
            fontWeight: 600,
            color: "#000",
          }}
        >
          Financial <span style={{ color: "#4F46E5" }}>Manager</span>
        </Typography.Title>
        <Typography.Text style={{ color: "#666" }}>
          Please sign in
        </Typography.Text>

        {/* Error message */}
        {generalError && (
          <Typography.Text
            style={{
              display: "block",
              color: "#FF0004",
              fontWeight: 500,
              marginTop: 15,
              marginBottom: 5,
            }}
          >
            {generalError}
          </Typography.Text>
        )}

        {success && (
          <Typography.Text
            style={{
              display: "block",
              color: "green",
              fontWeight: 500,
              marginTop: 10,
            }}
          >
            Sign In Successfully
          </Typography.Text>
        )}

        {/* Form */}
        <form onSubmit={signInHandle} style={{ marginTop: 20 }}>
          <Input
            name="email"
            placeholder="Please enter your email ..."
            value={email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "input-error" : ""}
            style={{ ...getInputStyle("email") }}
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
            placeholder="Please enter your password ..."
            value={password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={errors.password ? "input-error" : ""}
            style={{ ...getInputStyle("password") }}
          />
          {errors.password && (
            <Typography.Text
              type="danger"
              style={{ display: "block", textAlign: "left", marginBottom: 8 }}
            >
              {errors.password}
            </Typography.Text>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 5,
              marginBottom: 15,
            }}
          >
            <Checkbox
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            >
              Remember me
            </Checkbox>
            <Typography.Text style={{ fontSize: 13 }}>
              Don’t have an account?{" "}
              <a href="/signup" style={{ color: "#4F46E5" }}>
                click here!
              </a>
            </Typography.Text>
          </div>

          <Button
            htmlType="submit"
            type="primary"
            style={{
              width: "100%",
              backgroundColor: "#4F46E5",
              borderColor: "#4F46E5",
              borderRadius: 5,
              fontWeight: 500,
              height: 40,
            }}
          >
            {loading ? <Spin /> : "Sign In"}
          </Button>
        </form>

        <Typography.Text
          style={{
            display: "block",
            marginTop: 25,
            fontSize: 12,
            color: "#999",
          }}
        >
          © 2025 - Rikkei Education
        </Typography.Text>
      </Card>
    </div>
  );
}
