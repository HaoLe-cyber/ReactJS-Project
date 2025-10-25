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
};
