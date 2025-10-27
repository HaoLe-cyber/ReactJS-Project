/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Button, DatePicker, Input, message, Select, Table } from "antd";
import Title from "antd/es/typography/Title";
import dayjs from "dayjs";
import { Apis } from "../../apis";

export default function UserHistory() {
  const [categories, setCategories] = useState<any[]>([
    { id: "1", name: "Tiền ăn" },
    { id: "2", name: "Tiền đi chơi" },
    { id: "3", name: "Tiền tích lũy" },
  ]);
  const [user, setUser] = useState<any>(null);
  const [month, setMonth] = useState(dayjs());
  const [monthlyData, setMonthlyData] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [note, setNote] = useState<string>("");
  const [showAlert, setShowAlert] = useState(false);

  const fetchData = async () => {
    if (!user) return;

    try {
      const monthStr = month.format("YYYY-MM-DD");
      const monthly = await Apis.budget.getByUserAndMonth(user.id, monthStr);
      setMonthlyData(monthly);

      const trans = await Apis.budget.getTransactionsByUserAndMonth(
        user.id,
        monthStr
      );
      setTransactions(trans);
    } catch (err) {
      message.error("Fetch data for History failed", err);
    }
  };

  const handleAddTransaction = async () => {
    if (!selectedCategory || !amount) {
      message.error("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      const newTransaction = {
        id: crypto.randomUUID(),
        userId: user.id,
        month: month.format("YYYY-MM-DD"),
        categoryId: selectedCategory,
        amount,
        note,
        date: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      };
      await Apis.budget.addTransaction(newTransaction);
      message.success("Thêm chi tiêu thành công!");
      fetchData();
      // Kiểm tra cảnh báo
      const selectedCat = monthlyData?.categories.find(
        (c) => c.id === selectedCategory
      );
      if (selectedCat && amount > selectedCat.budget) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 4000);
      }
    } catch (err) {
      console.error(err);
      message.error("Thêm chi tiêu thất bại!");
    }
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    message.success("Đã xóa giao dịch!");
  };

  return (
    <div
      style={{
        padding: 24,
        background: "#fff",
        borderRadius: 8,
        width: "80%",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* ====== PHẦN 1: QUẢN LÝ TÀI CHÍNH CÁ NHÂN ====== */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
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

        <Title level={4} style={{ color: "#1E1E1E" }}>
          📊 Quản Lý Tài Chính Cá Nhân
        </Title>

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
              {monthlyData?.balance
                ? monthlyData.balance.toLocaleString()
                : "0"}{" "}
              VND
            </span>
          </p>
        </div>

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

      {/* ====== PHẦN 2: LỊCH SỬ GIAO DỊCH ====== */}
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 24,
          width: "90%",
          margin: "0 auto 40px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={5} style={{ marginBottom: 20 }}>
          🧾 Lịch Sử Giao Dịch (Theo Tháng)
        </Title>

        {/* --- Form thêm giao dịch --- */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <Input
            type="number"
            placeholder="Số tiền chi tiêu"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ width: 180 }}
          />

          <Select
            placeholder="Chọn danh mục"
            value={selectedCategory}
            onChange={(value) => setSelectedCategory(value)}
            style={{ width: 200 }}
          >
            {monthlyData?.categories?.map((cate: any) => (
              <Select.Option key={cate.id} value={cate.id}>
                {cate.categoryId}
              </Select.Option>
            ))}
          </Select>

          <Input
            placeholder="Ghi chú"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ width: 220 }}
          />

          <Button type="primary" onClick={handleAddTransaction}>
            Thêm
          </Button>
        </div>

        {/* --- Bảng lịch sử giao dịch --- */}
        <Table
          bordered
          pagination={{ pageSize: 5 }}
          dataSource={transactions}
          rowKey="id"
        >
          <Table.Column
            title="STT"
            render={(_, __, index) => index + 1}
            width={60}
          />
          <Table.Column
            title="Danh mục"
            render={(record: any) => {
              const cat = monthlyData?.categories?.find(
                (c: any) => c.id === record.categoryId
              );
              return cat ? cat.categoryId : "Không xác định";
            }}
          />
          <Table.Column
            title="Số tiền chi tiêu"
            dataIndex="amount"
            render={(value) => `${value.toLocaleString()} VND`}
          />
          <Table.Column title="Ghi chú" dataIndex="note" />
          <Table.Column
            title="Ngày tạo"
            dataIndex="date"
            render={(value) => dayjs(value).format("DD/MM/YYYY")}
          />
          <Table.Column
            title="Hành động"
            render={(record: any) => (
              <Button
                type="link"
                danger
                onClick={() => handleDeleteTransaction(record.id)}
              >
                Xóa
              </Button>
            )}
          />
        </Table>
      </div>

      {/* ====== POPUP CẢNH BÁO ====== */}
      {showAlert && (
        <div
          style={{
            position: "fixed",
            top: 20,
            right: 20,
            background: "#ff4d4f",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: 8,
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            zIndex: 999,
          }}
        >
          ⚠️ Cảnh báo: Số tiền chi tiêu vượt quá ngân sách!
        </div>
      )}
    </div>
  );
}
