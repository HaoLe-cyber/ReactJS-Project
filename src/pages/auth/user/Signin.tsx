/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input, Button, Typography, Spin, Card } from "antd";
import React, { useEffect, useState, type FormEvent } from "react";
import "./Signup.css";
import { Apis } from "../../../apis";
import backgroundImage from "../../../assets/images/background_image.png";

export default function Signin() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  //Validation states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //Error states
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  let data = {
    email: email,
    password: password,
  };

  useEffect(() => {
    function checkLoggedUser() {
      const user = JSON.parse(localStorage.getItem("user"));

      if (user && user.isAdmin) {
        window.location.href = "/admin";
      }
      if (user && !user.isAdmin) {
        window.location.href = "/user/information";
      }
    }
    checkLoggedUser();
  }, []);

  //Real-time validation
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

  // Handle input changes (real-time)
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

    if (loading) {
      return;
    }

    setLoading(true);
    setSuccess(false);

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
      console.log("User " + result.email + " logged in");
      localStorage.setItem("user", JSON.stringify(result));
      setSuccess(true);

      console.log("SignIn Result:", result);

      if (!result.isAdmin) {
        window.location.href = "/";
      } else {
        window.location.href = "admin";
      }
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        password: err.message || "Login failed. Please try again.",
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
          Sign In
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
            Sign In Successfully
          </Typography.Text>
        )}

        <form onSubmit={signInHandle}>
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
            marginTop: 15,
            fontSize: 13,
          }}
        >
          You don't have account?{" "}
          <a
            href="/signup"
            style={{ color: "#1677ff", textDecoration: "none" }}
          >
            Sign Up Now
          </a>
        </Typography.Text>
      </Card>
    </div>
  );
}
