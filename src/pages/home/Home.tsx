import React from "react";
import { Button, Typography, message } from "antd";
import { Modal } from "antd";

export default function Home() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogOut = () => {
    console.log("Logout button clicked");

    Modal.confirm({
      title: "Are you sure you want to log out?",
      content: "You will need to sign in again to access your account.",
      okText: "Yes, Log Out",
      cancelText: "Cancel",
      okButtonProps: {
        danger: true,
        style: { borderRadius: 6, backgroundColor: "#ff4d4f" },
      },
      cancelButtonProps: { style: { borderRadius: 6 } },
      onOk: () => {
        localStorage.removeItem("user");
        message.success("Logged out successfully!");
        setTimeout(() => {
          window.location.href = "/signin";
        }, 800);
      },
    });
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography.Title level={2}>
        Welcome {user ? user.fullName || user.email : "Guest"}
      </Typography.Title>

      {user && (
        <Button
          type="primary"
          danger
          onClick={handleLogOut}
          style={{ marginTop: 20, borderRadius: 8 }}
        >
          Log Out
        </Button>
      )}
    </div>
  );
}
