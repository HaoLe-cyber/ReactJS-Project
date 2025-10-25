/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
import { Button, DatePicker, Input, message, Select, Table } from "antd";
import Title from "antd/es/skeleton/Title";
import dayjs, { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { Apis } from "../../apis";

export default function UserMonthlyCategory() {
  const [user, setUser] = useState<any>(null);
  const [month, setMonth] = useState<Dayjs>(dayjs());
  const [monthlyData, setMonthlyData] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [budget, setBudget] = useState<number>(0);
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchMonthlyData = async () => {
    if (!user) return;
    setLoading(true);

    const selectedMonth = month.format("YYYY-MM-DD");

    try {
      const res = await Apis.budget.getByUserAndMonth(user.id, selectedMonth);
      setMonthlyData(res);
    } catch (err) {
      console.error("Error fetching budget:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async () => {
    if (!selectedCategory || !budget)
      return message.error("Please fill all fields");

    const selectedMonth = month.format("YYYY-MM-DD");
    try {
      const newCategory = {
        id: crypto.randomUUID(),
        categoryId: selectedCategory,
        budget,
      };

      if (!monthlyData) {
        await Apis.budget.create({
          id: crypto.randomUUID(),
          userId: user.id,
          month: selectedMonth,
          balance: budget,
          categories: [newCategory],
        });
      } else {
        await Apis.budget.addCategoryToMonth(monthlyData.id, newCategory);
      }

      message.success("Added category successfully!");
      fetchMonthlyData();
    } catch (err) {
      console.error(err);
      message.error("Failed to add category");
    }
  };

  const handleUpdateCategoryBudget = async (
    categoryId: string,
    newBudget: number
  ) => {
    try {
      await Apis.budget.updateCategoryBudget(
        monthlyData.id,
        categoryId,
        newBudget
      );
      message.success("Updated budget successfully!");
      fetchMonthlyData();
    } catch (err) {
      console.error(err);
      message.error("Failed to update budget");
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    try {
      await Apis.budget.removeCategoryFromMonth(monthlyData.id, categoryId);
      message.success("Category deleted");
      fetchMonthlyData();
    } catch (err) {
      console.error(err);
      message.error("Failed to delete category");
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchMonthlyData();
    }
  }, [user, month]);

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
            width: "80%",
            margin: "0 auto 20px",
          }}
        >
          💸 Kiểm soát chi tiêu thông minh <br />
          <span style={{ fontSize: 13 }}>
            Theo dõi ngân sách và thu chi hàng tháng dễ dàng
          </span>
        </div>

        {/* --- Tiêu đề chính --- */}
        <Title level={4} style={{ color: "#1E1E1E" }}>
          📊 Quản Lý Tài Chính Cá Nhân
        </Title>

        {/* --- Hiển thị số tiền còn lại --- */}
        <div
          style={{
            backgroundColor: "#F8F8F8",
            borderRadius: 8,
            padding: 10,
            margin: "20px auto",
            width: "60%",
          }}
        >
          <p style={{ marginBottom: 0, color: "#16a34a", fontWeight: 500 }}>
            Số tiền còn lại:{" "}
            <span style={{ color: "#16a34a" }}>
              {balance ? balance.toLocaleString() : "0"} VND
            </span>
          </p>
        </div>

        {/* --- Chọn tháng --- */}
        <div
          style={{
            backgroundColor: "#F8F8F8",
            borderRadius: 8,
            padding: "14px 20px",
            margin: "0 auto 15px",
            width: "60%",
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
            picker="month"
            value={month}
            onChange={(value) => setMonth(value || dayjs())}
            style={{ width: 200 }}
          />
        </div>
      </div>
      {/* --- Form tạo danh mục chi tiêu --- */}
      <div
        style={{
          backgroundColor: "#f9f9f9",
          borderRadius: 10,
          padding: 24,
          width: "70%",
          margin: "0 auto 30px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={5} style={{ textAlign: "center", color: "#1E1E1E" }}>
          ➕ Thêm Danh Mục Chi Tiêu
        </Title>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            marginTop: 20,
          }}
        >
          {/* Chọn danh mục */}
          <Select
            placeholder="Chọn danh mục"
            value={selectedCategory || undefined}
            onChange={(value) => setSelectedCategory(value)}
            style={{ width: 220 }}
          >
            {categories.map((cate) => (
              <Select.Option key={cate.id} value={cate.id}>
                {cate.name}
              </Select.Option>
            ))}
          </Select>

          {/* Nhập ngân sách */}
          <Input
            type="number"
            placeholder="Nhập ngân sách (VND)"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            style={{ width: 200 }}
          />

          <Button type="primary" onClick={handleAddCategory}>
            Thêm
          </Button>
        </div>
      </div>

      {/* --- Bảng hiển thị danh mục đã tạo --- */}
      <div
        style={{
          width: "80%",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: 8,
          padding: 20,
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={5} style={{ marginBottom: 16 }}>
          📚 Danh Mục Chi Tiêu Của Tháng
        </Title>

        <Table
          dataSource={monthlyData?.categories || []}
          pagination={false}
          rowKey="id"
          bordered
        >
          <Table.Column
            title="Tên danh mục"
            render={(record: any) => {
              const cat = categories.find((c) => c.id === record.categoryId);
              return cat ? cat.name : "Không xác định";
            }}
          />
          <Table.Column
            title="Ngân sách (VND)"
            dataIndex="budget"
            render={(value) => value.toLocaleString()}
          />
          <Table.Column
            title="Thao tác"
            render={(record: any) => (
              <>
                <Button
                  type="link"
                  onClick={() =>
                    handleUpdateCategoryBudget(record.id, record.budget + 50000)
                  }
                >
                  +50K
                </Button>
                <Button
                  type="link"
                  danger
                  onClick={() => handleDeleteCategory(record.id)}
                >
                  Xóa
                </Button>
              </>
            )}
          />
        </Table>
      </div>
    </div>
  );
}
