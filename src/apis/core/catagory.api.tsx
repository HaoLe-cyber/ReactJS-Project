/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { message } from "antd";
import axios from "axios";

export interface CategoryDTO {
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

  create: async (data: CategoryDTO) => {
    let result = await axios.post(`http://localhost:3000/catagories`, {
      ...data,
      status: true,
    });

    return result.data;
  },
};
