/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Layout, Menu, Avatar, Typography, Button } from "antd";
import {
  UserOutlined,
  TagsOutlined,
  HistoryOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useNavigate, Outlet } from "react-router-dom";

const { Header, Sider, Content } = Layout;

export default function UserLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleMenuClick = (e: any) => {
    if (e.key === "information") navigate("/user/information");
    if (e.key === "category") navigate("/user/category");
    if (e.key === "history") navigate("/user/history");
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.removeItem("user");
      navigate("/signin");
    }
  };

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f6fa" }}>
      {/* SIDEBAR */}
      <Sider
        width={230}
        style={{
          backgroundColor: "#fff",
          borderRight: "1px solid #f0f0f0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Logo + Menu */}
        <div>
          <div
            style={{
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderBottom: "1px solid #f0f0f0",
              backgroundColor: "#fff",
            }}
          >
            <Typography.Title
              level={5}
              style={{
                margin: 0,
                color: "#000",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Tài Chính Cá Nhân{" "}
              <span style={{ color: "#4F46E5", fontWeight: 700 }}>K24</span>
            </Typography.Title>
          </div>

          <Menu
            mode="inline"
            defaultSelectedKeys={["information"]}
            onClick={handleMenuClick}
            style={{
              borderRight: "none",
              paddingTop: 10,
            }}
            items={[
              {
                key: "information",
                icon: <UserOutlined />,
                label: "Information",
              },
              {
                key: "category",
                icon: <TagsOutlined />,
                label: "Category",
              },
              {
                key: "history",
                icon: <HistoryOutlined />,
                label: "History",
              },
            ]}
          />
        </div>

        {/* Logout */}
        <div
          style={{
            padding: "10px 16px",
            borderTop: "1px solid #f0f0f0",
          }}
        >
          <Button
            type="text"
            danger
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{
              width: "100%",
              textAlign: "left",
              borderRadius: 6,
            }}
          >
            Sign out
          </Button>
        </div>
      </Sider>

      {/* MAIN LAYOUT */}
      <Layout>
        {/* HEADER */}
        <Header
          style={{
            backgroundColor: "#4F46E5",
            padding: "0 20px",
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography.Text
            style={{
              fontWeight: 500,
              color: "#fff",
              fontSize: 14,
            }}
          >
            💡 Kiểm soát chi tiêu thông minh
          </Typography.Text>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar
              size="large"
              icon={<UserOutlined />}
              style={{ backgroundColor: "#fff", color: "#4F46E5" }}
            />
            <Typography.Text style={{ color: "#fff" }}>
              {user.fullName}
            </Typography.Text>
          </div>
        </Header>

        {/* CONTENT */}
        <Content
          style={{
            padding: 24,
            backgroundColor: "#f5f6fa",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
