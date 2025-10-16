/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prefer-const */
import type { message } from "antd";
import axios from "axios";

export interface SignUpDTO {
  fullName: string;
  email: string;
  password: string;
}

export const UserApi = {
  signUp: async (data: SignUpDTO) => {
    let result = await axios.get(
      `http://localhost:3000/users?email=` + data.email
    );

    if (result.data.length > 0) {
      throw {
        message: "Email da ton tai",
        isSuccess: false,
      };
    }

    let newUserRes = await axios
      .post(`http://localhost:3000/users`, {
        ...data,
        phone: "00000000001",
        gender: true,
        status: true,
        isAdmin: false,
      })
      .then((res) => {
        return res.data;
      })
      .catch((res) => {
        throw {
          message: "Loi trong dang ky",
        };
      });

    return newUserRes;
  },
};
