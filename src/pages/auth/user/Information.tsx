/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Button, Input, Modal, Form, Select, message, Typography } from "antd";
import { Apis } from "../../../apis";
import Title from "antd/es/skeleton/Title";

export default function UserInformation() {
  const [user, setUser] = useState<any>({});
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [formInfo] = Form.useForm();
  const [formPassword] = Form.useForm();
  const [loading, setLoading] = useState(false);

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

  const handleSaveBudget = () => {
    message.success("Saved monthly budget!");
  };

  return (
    <div
      style={{
        padding: 24,
        background: "#fff",
        borderRadius: 8,
        width: "80%",
        margin: "0 auto",
      }}
    >
      <Title level={4} style={{ textAlign: "center", marginBottom: 24 }}>
        Quản Lý Thông Tin Cá Nhân
      </Title>

      <div
        style={{ display: "flex", justifyContent: "space-between", gap: 20 }}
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
          type="primary"
          style={{ marginRight: 10 }}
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
