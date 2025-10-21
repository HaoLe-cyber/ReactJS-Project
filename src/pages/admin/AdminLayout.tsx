import React from "react";
import { Layout, Menu, Avatar, Typography, Button } from "antd";
import {
  AppstoreOutlined,
  UserOutlined,
  TagsOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

const { Header, Sider, Content } = Layout;

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to sign out?")) {
      localStorage.removeItem("user");
      window.location.href = "/signin";
    }
  };

  // Tự động set key đang active dựa trên URL hiện tại
  const selectedKey = location.pathname.includes("/users")
    ? "users"
    : location.pathname.includes("/category")
    ? "category"
    : "dashboard";

  return (
    <Layout style={{ minHeight: "100vh" }}>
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
        <div>
          <div
            style={{
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderBottom: "1px solid #f0f0f0",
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
              Financial{" "}
              <span style={{ color: "#1677ff", fontWeight: 700 }}>Manager</span>
            </Typography.Title>
          </div>

          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            style={{ borderRight: "none", paddingTop: 10 }}
            items={[
              {
                key: "dashboard",
                icon: <AppstoreOutlined />,
                label: "Dashboard",
                onClick: () => navigate("/admin"),
              },
              {
                key: "users",
                icon: <UserOutlined />,
                label: "Users",
                onClick: () => navigate("/admin/users"),
              },
              {
                key: "category",
                icon: <TagsOutlined />,
                label: "Category",
                onClick: () => navigate("/admin/category"),
              },
            ]}
          />
        </div>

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
        <Header
          style={{
            backgroundColor: "#fff",
            padding: "0 20px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <Avatar
            size="large"
            icon={<UserOutlined />}
            style={{ backgroundColor: "#1677ff" }}
          />
        </Header>

        <Content
          style={{
            padding: 24,
            backgroundColor: "#fafafa",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {/* ✅ Đây là chỗ hiển thị nội dung của từng route con */}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
