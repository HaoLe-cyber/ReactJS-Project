/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Button, DatePicker, Input, message, Select, Table } from "antd";
import Title from "antd/es/typography/Title";
import dayjs from "dayjs";
import { Apis } from "../../apis";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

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
  const [searchText, setSearchText] = useState("");
  const [filteredTransactions, setFilteredTransactions] = useState<any[]>([]);
  const [note, setNote] = useState<string>("");
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    if (user) fetchData();
  }, [user, month]);

  useEffect(() => {
    Apis.category
      .getAllInfo()
      .then((data) => setCategories(data))
      .catch(() => message.error("Lấy danh mục thất bại"));
  }, []);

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

      // Ghi giao dịch mới
      await Apis.budget.addTransaction(newTransaction);

      // Cập nhật lại balance (trừ đi phần đã chi)
      await Apis.budget.updateBalanceAfterTransaction(monthlyData.id, amount);

      // Lấy lại dữ liệu giao dịch sau khi thêm
      const updatedTransactions =
        await Apis.budget.getTransactionsByUserAndMonth(
          user.id,
          month.format("YYYY-MM-DD")
        );

      // Tính tổng chi tiêu của danh mục vừa thêm
      const totalSpentForCategory = updatedTransactions
        .filter((t: any) => t.categoryId === selectedCategory)
        .reduce((sum: number, t: any) => sum + Number(t.amount), 0);

      // Tìm thông tin danh mục
      const selectedCat = monthlyData?.categories.find(
        (c: any) => c.id === selectedCategory
      );

      // Kiểm tra nếu tổng chi tiêu vượt ngân sách
      if (selectedCat && totalSpentForCategory > selectedCat.budget) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 4000);
      }

      message.success("Thêm chi tiêu thành công!");
      fetchData();
    } catch (err) {
      console.error(err);
      message.error("Thêm chi tiêu thất bại!");
    }
  };

  const handleDeleteTransaction = async (id: string) => {
    try {
      // Lấy thông tin giao dịch bị xóa
      const deletedTransaction = transactions.find((t) => t.id === id);
      if (!deletedTransaction) {
        message.error("Không tìm thấy giao dịch để xóa!");
        return;
      }
      await Apis.budget.deleteTransaction(id);

      // Cộng lại số tiền vừa xóa vào balance
      await Apis.budget.updateBalanceAfterTransaction(
        monthlyData.id,
        -deletedTransaction.amount
      );
      message.success("Đã xóa giao dịch và hoàn tiền!");
      fetchData();
    } catch (err) {
      console.error(err);
      message.error("Xóa giao dịch thất bại!");
    }
  };

  const handleSort = (order: "asc" | "desc") => {
    const sorted = [...transactions].sort((a, b) =>
      order === "asc" ? a.amount - b.amount : b.amount - a.amount
    );
    setFilteredTransactions(sorted);
  };

  const handleSearch = () => {
    if (!searchText.trim()) {
      setFilteredTransactions(transactions);
      return;
    }

    const filtered = transactions.filter((t) =>
      t.note?.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredTransactions(filtered);
  };

  return (
    <div
      style={{
        padding: 24,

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
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: 10,
            margin: "20px auto",
            width: "80%",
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
              {monthlyData?.balance
                ? monthlyData.balance.toLocaleString()
                : "0"}{" "}
              VND
            </p>
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: "14px 20px",
            margin: "0 auto 15px",
            width: "80%",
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
            value={month}
            onChange={(value) => setMonth(value || dayjs())}
            style={{ width: 200 }}
          />
        </div>

        {/* --- Form thêm giao dịch --- */}
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: "14px 20px",
            margin: "0 auto 15px",
            width: "80%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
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
            {monthlyData?.categories?.map((cate: any) => {
              const matched = categories.find((c) => c.id === cate.categoryId);
              return (
                <Select.Option key={cate.id} value={cate.id}>
                  {matched ? matched.name : "Không xác định"}
                </Select.Option>
              );
            })}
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
      </div>

      {/* ====== PHẦN 2: LỊCH SỬ GIAO DỊCH ====== */}
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 24,
          width: "80%",
          margin: "0 auto 40px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Title level={5} style={{ margin: 0, fontSize: 15 }}>
            🧾 Lịch Sử Giao Dịch (Theo Tháng)
          </Title>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Select
              placeholder="Sắp xếp theo giá"
              style={{ width: 160 }}
              onChange={(value) => handleSort(value)}
            >
              <Select.Option value="asc">Tăng dần</Select.Option>
              <Select.Option value="desc">Giảm dần</Select.Option>
            </Select>

            <Input
              placeholder="Tìm nội dung"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 150 }}
            />

            <Button type="primary" onClick={handleSearch}>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </Button>
          </div>
        </div>

        {/* --- Bảng lịch sử giao dịch --- */}
        <Table
          bordered
          pagination={{ pageSize: 5 }}
          dataSource={
            filteredTransactions.length ? filteredTransactions : transactions
          }
          rowKey="id"
        >
          <Table.Column
            title="STT"
            render={(_, __, index) => index + 1}
            width={60}
          />
          <Table.Column
            title="Category"
            render={(record: any) => {
              const cat = monthlyData?.categories?.find(
                (c: any) => c.id === record.categoryId
              );
              const matched = categories.find((c) => c.id === cat?.categoryId);
              return matched ? matched.name : "Không xác định";
            }}
          />

          <Table.Column
            title="Budget"
            dataIndex="amount"
            render={(value) =>
              value ? `${Number(value).toLocaleString()} VND` : "0 VND"
            }
          />
          <Table.Column title="Note" dataIndex="note" />

          <Table.Column
            title="Actions"
            render={(record: any) => (
              <Button
                type="link"
                danger
                onClick={() => handleDeleteTransaction(record.id)}
              >
                <FontAwesomeIcon icon={faTrashCan} />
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
