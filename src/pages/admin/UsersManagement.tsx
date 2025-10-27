import React, { useEffect, useState } from "react";
import { Apis } from "../../apis";
import type { GetAllUser } from "../../apis/core/user.api";
import { Button, Input, Pagination, Popconfirm, Spin, Table, Tag } from "antd";
import { LockOutlined, UnlockOutlined } from "@ant-design/icons";

export default function UsersManagement() {
  const [users, setUsers] = useState<GetAllUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<GetAllUser[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(8);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    function checkLoggedUser() {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        window.location.href = "/signin";
      }
    }
    checkLoggedUser();
  }, []);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      try {
        const res = await Apis.user.getAll();
        setUsers(res);
        setFilteredUsers(res);
      } catch (err) {
        console.log("Error fetching users: ", err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter((user) =>
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const toggleStatus = async (userId: string, currentStatus: boolean) => {
    try {
      const updatedUsers = users.map((u) =>
        u.id == userId ? { ...u, status: !currentStatus } : u
      );

      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
    } catch (err) {
      console.error("Failed to update user status:", err);
    }
  };

  const startIndex = (currentPage - 1) * pageSize;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + pageSize);

  return (
    <div
      style={{
        padding: 24,
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
      }}
    >
      {/* --- Header: Title + Search --- */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontWeight: 600,
            color: "#000",
          }}
        >
          Users Management
        </h2>

        <Input
          placeholder="Search user by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: 300,
            borderRadius: 6,
            height: 38,
          }}
        />
      </div>

      {/* --- Main Content --- */}
      {loading ? (
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <Table
            dataSource={currentUsers}
            pagination={false}
            rowKey="id"
            bordered
            style={{
              borderRadius: 8,
              marginTop: 50,
              overflow: "hidden",
            }}
          >
            <Table.Column
              title="STT"
              render={(_, __, index) => startIndex + index + 1}
            />
            <Table.Column title="Name" dataIndex="fullName" />
            <Table.Column title="Email" dataIndex="email" />
            <Table.Column title="Phone" dataIndex="phone" />
            <Table.Column
              title="Gender"
              render={(record: GetAllUser) =>
                record.gender ? "Male" : "Female"
              }
            />
            <Table.Column
              title="Status"
              render={(record: GetAllUser) =>
                record.status ? (
                  <Tag color="green">Active</Tag>
                ) : (
                  <Tag color="red">Deactivate</Tag>
                )
              }
            />
            <Table.Column
              title="Action"
              render={(record: GetAllUser) => (
                <Popconfirm
                  title={`Are you sure to ${
                    record.status ? "deactivate" : "activate"
                  } this user?`}
                  onConfirm={() => toggleStatus(record.id, record.status)}
                >
                  <Button
                    type="text"
                    icon={
                      record.status ? (
                        <LockOutlined style={{ color: "red" }} />
                      ) : (
                        <UnlockOutlined style={{ color: "green" }} />
                      )
                    }
                  />
                </Popconfirm>
              )}
            />
          </Table>

          {/* --- Pagination --- */}
          <div
            style={{
              marginTop: 50,
              display: "flex",
              justifyContent: "flex-end", // 👉 canh phải
            }}
          >
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={filteredUsers.length}
              onChange={(page) => setCurrentPage(page)}
            />
          </div>
        </>
      )}
    </div>
  );
}
