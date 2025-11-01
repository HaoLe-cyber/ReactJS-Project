/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Modal,
  Form,
  Select,
  message,
  Typography,
  DatePicker,
} from "antd";
import { Apis } from "../../apis";
import Title from "antd/es/typography/Title";
import dayjs from "dayjs";

export default function UserInformation() {
  const [user, setUser] = useState<any>({});
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [formInfo] = Form.useForm();
  const [formPassword] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(dayjs());
  const [balance, setBalance] = useState<number | null>(null);
  const [budget, setBudget] = useState<number | null>(null);

  useEffect(() => {
    async function fetchBudget() {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (!user?.id) return;

      const monthStr = selectedMonth.format("YYYY-MM-DD");
      const res = await Apis.budget.getByUserAndMonth(user.id, monthStr);

      if (res && Array.isArray(res.categories)) {
        const totalBudget = res.categories.reduce(
          (sum: number, c: any) => sum + (c.budget || 0),
          0
        );

        setBudget(totalBudget);
        setBalance(res.balance ?? totalBudget);
      } else {
        setBudget(null);
        setBalance(null);
      }
    }

    fetchBudget();
  }, [selectedMonth]);

  useEffect(() => {
    function checkLoggedUser() {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        window.location.href = "/signin";
      }
    }
    checkLoggedUser();
  }, []);

  async function handleSaveBudget() {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const monthStr = selectedMonth.format("YYYY-MM-DD");
    const existing = await Apis.budget.getByUserAndMonth(user.id, monthStr);

    const data = {
      month: monthStr,
      balance: budget || 0,
      userId: user.id,
      categories: [],
    };

    if (existing) {
      await Apis.budget.update(existing.id, data);
      message.success("Budget updated successfully");
    } else {
      await Apis.budget.create(data);
      message.success("Budget saved successfully!");
    }
  }

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (localUser?.id) {
      fetchUser(localUser.id);
    }
  }, []);

  const fetchUser = async (id: string) => {
    try {
      setLoading(true);
      const res = await Apis.user.getById(id);
      setUser(res.data || res);
    } catch (err) {
      message.error("Failed to load user info");
    } finally {
      setLoading(false);
    }
  };

  // Hàm thao tác cho đổi thông tin người dùng
  const handleEditInfo = () => {
    if (!user) return;
    formInfo.setFieldsValue({
      fullName: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
      gender: user.gender ? "Male" : "Female",
    });
    setIsInfoModalOpen(true);
  };

  const handleSaveInfo = async () => {
    try {
      const values = await formInfo.validateFields();
      const updated = await Apis.user.updateInfo(user.id, {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        gender: values.gender === "Male",
      });
      setUser(updated);
      message.success("Information updated successfully");
      setIsInfoModalOpen(false);
    } catch (err) {
      message.error("Failed to update info");
    }
  };

  // Hàm thao tác cho đổi mật khẩu người dùng

  const handleChangePassword = () => {
    formPassword.resetFields();
    setIsPasswordModalOpen(true);
  };

  const handleSavePassword = async () => {
    try {
      const values = await formPassword.validateFields();
      if (values.newPassword !== values.confirmPassword) {
        message.error("Passwords do not match!");
        return;
      }

      await Apis.user.updatePassword(user.id, values.newPassword);
      message.success("Password updated successfully");
      setIsPasswordModalOpen(false);
    } catch (err) {
      message.error("Failed to update password");
    }
  };

  return (
    <div>
      {/* ====== PHẦN 1: QUẢN LÝ TÀI CHÍNH CÁ NHÂN ====== */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        {/* --- Banner kiểm soát chi tiêu --- */}
        <div
          style={{
            backgroundColor: "#4F46E5",
            color: "#fff",
            padding: "14px 0",
            borderRadius: 8,
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            width: "70%",
            margin: "0 auto 20px",
          }}
        >
          💸 Kiểm soát chi tiêu thông minh <br />
          <span style={{ fontSize: 13 }}>
            Theo dõi ngân sách và thu chi hàng tháng dễ dàng
          </span>
        </div>

        <Title level={4} style={{ color: "#1E1E1E" }}>
          📊 Quản Lý Tài Chính Cá Nhân
        </Title>

        {/* --- Hiển thị số tiền còn lại --- */}
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: 10,
            margin: "20px auto",
            width: "70%",
          }}
        >
          <p
            style={{
              marginBottom: 0,
              color: "#6B7280",
              fontWeight: 500,
              fontSize: 16,
            }}
          >
            Số tiền còn lại:{" "}
            <p style={{ color: "#16a34a", fontSize: 20 }}>
              {balance ? balance.toLocaleString() : "0"} VND
            </p>
          </p>
        </div>

        {/* --- Chọn tháng --- */}
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: "14px 20px",
            margin: "0 auto 15px",
            width: "70%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span role="img" aria-label="calendar">
            🗓️
          </span>
          <span>Chọn tháng:</span>
          <DatePicker
            picker="date"
            value={selectedMonth}
            onChange={(value) => setSelectedMonth(value || dayjs())}
            style={{ width: 200 }}
          />
        </div>

        {/* --- Ngân sách tháng --- */}
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: "14px 20px",
            margin: "0 auto",
            width: "70%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span role="img" aria-label="money">
            💰
          </span>
          <span>Ngân sách tháng:</span>
          <Input
            type="number"
            placeholder="VD: 5000000"
            value={budget ?? ""}
            onChange={(e) => setBudget(Number(e.target.value))}
            style={{ width: 150 }}
          />
          <Button type="primary" onClick={handleSaveBudget}>
            Lưu
          </Button>
        </div>
      </div>

      {/* ====== PHẦN 2: QUẢN LÝ THÔNG TIN CÁ NHÂN ====== */}
      <Title
        level={4}
        style={{ textAlign: "center", marginBottom: 24, color: "#4F46E5" }}
      >
        Quản Lý Thông Tin Cá Nhân
      </Title>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 20,
          width: "70%",
          margin: "0 auto",
        }}
      >
        <div style={{ flex: 1 }}>
          <label>Name</label>
          <Input value={user.fullName} disabled style={{ marginBottom: 10 }} />
          <label>Phone</label>
          <Input value={user.phone} disabled style={{ marginBottom: 10 }} />
        </div>
        <div style={{ flex: 1 }}>
          <label>Email</label>
          <Input value={user.email} disabled style={{ marginBottom: 10 }} />
          <label>Gender</label>
          <Input
            value={user.gender ? "Male" : "Female"}
            disabled
            style={{ marginBottom: 10 }}
          />
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <Button
          type="default"
          style={{ marginRight: 10, borderColor: "#4F46E5", color: "#4F46E5" }}
          onClick={handleEditInfo}
        >
          Change Information
        </Button>

        <Button
          type="default"
          style={{ borderColor: "#4F46E5", color: "#4F46E5" }}
          onClick={handleChangePassword}
        >
          Change Password
        </Button>
      </div>

      {/* === Modal Change Information === */}
      <Modal
        open={isInfoModalOpen}
        title="Change Information"
        onCancel={() => setIsInfoModalOpen(false)}
        onOk={handleSaveInfo}
        okText="Save"
      >
        <Form form={formInfo} layout="vertical">
          <Form.Item
            label="Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Please enter phone" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Gender"
            name="gender"
            rules={[{ required: true, message: "Please select gender" }]}
          >
            <Select>
              <Select.Option value="Male">Male</Select.Option>
              <Select.Option value="Female">Female</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* === Modal Change Password === */}
      <Modal
        open={isPasswordModalOpen}
        title="Change Password"
        onCancel={() => setIsPasswordModalOpen(false)}
        onOk={handleSavePassword}
        okText="Save"
      >
        <Form form={formPassword} layout="vertical">
          <Form.Item
            label="Old Password"
            name="oldPassword"
            rules={[{ required: true, message: "Please enter old password" }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[{ required: true, message: "Please enter new password" }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="Confirm New Password"
            name="confirmPassword"
            rules={[{ required: true, message: "Please confirm password" }]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
