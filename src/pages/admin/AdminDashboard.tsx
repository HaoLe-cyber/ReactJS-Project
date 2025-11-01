/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, Col, Row, Typography } from "antd";
import { useEffect, useState } from "react";
import { Apis } from "../../apis";

const { Title } = Typography;

export default function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const users = await Apis.user.getAll();
      const categories = await Apis.category.getAllInfo();
      const transactions = await Apis.budget.getAllTransactions();
      const monthly = await Apis.budget.getAll();

      setTotalUsers(users.length || 0);
      setTotalCategories(categories.length || 0);

      // Tổng spending
      const totalSpending = transactions.reduce(
        (sum: number, item: any) => sum + (item.amount || 0),
        0
      );
      setTotalTransactions(totalSpending);

      // Tổng balance trong tất cả MonthlyCategories
      const totalBal = monthly.reduce(
        (sum: number, item: any) => sum + (item.balance || 0),
        0
      );
      setTotalBalance(totalBal);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    }
  };

  const stats = [
    { title: "USER", value: totalUsers },
    { title: "CATEGORY", value: totalCategories },
    { title: "SPENDING", value: totalTransactions.toLocaleString() },
    { title: "TOTAL MONEY", value: totalBalance.toLocaleString() },
  ];

  return (
    <div>
      <Row gutter={[24, 24]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={12} lg={6} key={index}>
            <Card
              style={{
                textAlign: "center",
                borderRadius: 10,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <Title level={4}>{stat.title}</Title>
              <Title level={2} style={{ color: "#4F46E5" }}>
                {stat.value}
              </Title>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
