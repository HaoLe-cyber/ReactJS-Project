/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { message } from "antd";
import axios from "axios";

export interface CategoryDTO {
  id: string;
  name: string;
  imgUrl: string;
  status: boolean;
}

export const CategoryApi = {
  getAllInfo: async () => {
    try {
      const getAllCategoryItems = await axios.get(
        "http://localhost:3000/catagories"
      );
      console.log("All items", getAllCategoryItems);

      if (getAllCategoryItems.data.length <= 0) {
        throw {
          message: "Category List Empty",
        };
      }

      return getAllCategoryItems.data;
    } catch (err) {
      throw err.message ? err : { message: "fetch items from Api failed" };
    }
  },

  create: async (categoryData: any) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/categories`,
        categoryData
      );
      console.log("Created Category:", res.data);
      return res.data;
    } catch (err: any) {
      console.error("Create category failed:", err);
      throw {
        message: err.response?.data?.message || "Create category failed",
      };
    }
  },

  update: async (categoryData: any) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/categories/${categoryData.id}`,
        categoryData
      );
      console.log("Updated Category:", res.data);
      return res.data;
    } catch (err: any) {
      console.error("Update category failed:", err);
      throw {
        message: err.response?.data?.message || "Update category failed",
      };
    }
  },
};
