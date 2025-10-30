/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";

export const BudgetApi = {
  getByUserAndMonth: async (userId: string, month: string) => {
    const res = await axios.get(
      `http://localhost:3000/MonthlyCategories?userId=${userId}&month=${month}`
    );
    return res.data.length ? res.data[0] : null;
  },

  create: async (data: any) => {
    let res = await axios.post(`http://localhost:3000/MonthlyCategories`, data);
    return res.data;
  },

  update: async (id: string, data: any) => {
    let res = await axios.put(
      `http://localhost:3000/MonthlyCategories/${id}`,
      data
    );
    return res.data;
  },

  // thêm 1 danh mục mới vào mảng categories
  addCategoryToMonth: async (monthId: string, newCategory: any) => {
    const { data } = await axios.get(
      `http://localhost:3000/MonthlyCategories/${monthId}`
    );
    const updatedCategories = [...(data.categories || []), newCategory];

    const res = await axios.patch(
      `http://localhost:3000/MonthlyCategories/${monthId}`,
      { categories: updatedCategories }
    );

    return res.data;
  },

  // cập nhật ngân sách của một danh mục trong tháng
  updateCategoryBudget: async (
    monthId: string,
    categoryId: string,
    newBudget: number
  ) => {
    const { data } = await axios.get(
      `http://localhost:3000/MonthlyCategories/${monthId}`
    );

    const updatedCategory = data.categories.map((cate: any) =>
      cate.id == categoryId ? { ...cate, budget: newBudget } : cate
    );

    const res = await axios.patch(
      `http://localhost:3000/MonthlyCategories/${monthId}`,
      { categories: updatedCategory }
    );

    return res.data;
  },

  updateBalanceAfterTransaction: async (monthId: string, spent: number) => {
    const { data } = await axios.get(
      `http://localhost:3000/MonthlyCategories/${monthId}`
    );
    const newBalance = data.balance - spent;
    const res = await axios.patch(
      `http://localhost:3000/MonthlyCategories/${monthId}`,
      { balance: newBalance }
    );
    return res.data;
  },

  // xóa 1 danh mục chi tiêu khỏi tháng
  removeCategoryFromMonth: async (monthId: string, categoryId: string) => {
    const { data } = await axios.get(
      `http://localhost:3000/MonthlyCategories/${monthId}`
    );
    const updatedCategories = data.categories.filter(
      (cat: any) => cat.id !== categoryId
    );

    const res = await axios.patch(
      `http://localhost:3000/MonthlyCategories/${monthId}`,
      { categories: updatedCategories }
    );

    return res.data;
  },

  // Lấy danh sách giao dịch (transactions) theo userId và tháng
  getTransactionsByUserAndMonth: async (userId: string, month: string) => {
    const res = await axios.get(
      `http://localhost:3000/transactions?userId=${userId}&month=${month}`
    );
    return res.data || [];
  },

  // Thêm một giao dịch mới
  addTransaction: async (data: any) => {
    try {
      const res = await axios.post(`http://localhost:3000/transactions`, data);
      return res.data;
    } catch (err) {
      console.error("Add transaction failed:", err);
      throw err;
    }
  },

  // Xóa transaction
  deleteTransaction: async (id: string) => {
    try {
      const res = await axios.delete(
        `http://localhost:3000/transactions/${id}`
      );
      return res.data;
    } catch (err) {
      console.error("Delete transaction failed:", err);
      throw err;
    }
  },

  // === 💰 TÍNH TOÁN NGÂN SÁCH CÒN LẠI ===
  calculateRemainingBudget: async (userId: string, month: string) => {
    const [monthlyRes, transRes] = await Promise.all([
      axios.get(
        `http://localhost:3000/MonthlyCategories?userId=${userId}&month=${month}`
      ),
      axios.get(
        `http://localhost:3000/transactions?userId=${userId}&month=${month}`
      ),
    ]);

    if (!monthlyRes.data.length) return 0;
    const monthly = monthlyRes.data[0];
    const transactions = transRes.data;

    // Tổng chi tiêu từng danh mục
    const spentByCategory: Record<string, number> = {};
    transactions.forEach((t: any) => {
      if (!spentByCategory[t.categoryId]) spentByCategory[t.categoryId] = 0;
      spentByCategory[t.categoryId] += Number(t.amount);
    });

    // Tổng ngân sách - tổng chi tiêu
    const totalBudget = monthly.categories.reduce(
      (sum: number, c: any) => sum + c.budget,
      0
    );
    const totalSpent = Object.values(spentByCategory).reduce(
      (sum: number, value: any) => sum + value,
      0
    );

    return totalBudget - totalSpent;
  },

  // Apis dùng cho trang AdminDashboard
  getAll: async () => {
    const res = await axios.get("http://localhost:3000/MonthlyCategories");
    return res.data || [];
  },

  getAllTransactions: async () => {
    const res = await axios.get("http://localhost:3000/transactions");
    return res.data || [];
  },
};
