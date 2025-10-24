/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";

export const BudgetApi = {
  getByUserAndMonth: async (userId: string, month: string) => {
    let res = await axios.get(`http://localhost:3000/MonthlyCategories`);
    const userMonth = res.data.find(
      (item: any) => item.userId == userId && item.month == month
    );
    return userMonth || null;
  },

  create: async (data: any) => {
    let res = await axios.post(`http://localhost:3000/MonthlyCategories`, data);
    return res.data;
  },

  update: async (id: string, data: any) => {
    let res = await axios.put(`http://localhost:3000/MonthlyCategories`, data);
    return res.data;
  },
};
