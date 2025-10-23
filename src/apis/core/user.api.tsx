/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prefer-const */
import { message } from "antd";
import axios from "axios";

export interface GetAllUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  gender: boolean;
  status: boolean;
  isAdmin: boolean;
}

export interface SignUpDTO {
  fullName: string;
  email: string;
  password: string;
}

export interface SignInDTO {
  email: string;
  password: string;
}

export interface InformationDTO {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  gender: boolean;
}

export const UserApi = {
  signUp: async (data: SignUpDTO) => {
    let result = await axios.get(
      `http://localhost:3000/users?email=` + data.email
    );

    if (result.data.length > 0) {
      throw {
        message: "Exsited Email",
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

  signIn: async (data: SignInDTO) => {
    try {
      let findUserByEmail = await axios.get(
        `http://localhost:3000/users?email=` + data.email
      );
      console.log("User found by Email", findUserByEmail);
      const user = findUserByEmail.data[0];

      if (findUserByEmail.data.length <= 0) {
        throw {
          message: "User does not exist",
        };
      }

      if (data.password != user.password) {
        throw {
          message: "Wrond password",
        };
      }

      return user;
    } catch (err) {
      throw err.message ? err : { message: "Sign in failed" };
    }
  },

  getAll: async () => {
    try {
      const getAllUsers = await axios.get(`http://localhost:3000/users`);
      console.log("All Users", getAllUsers);

      if (getAllUsers.data.length <= 0) {
        throw {
          message: "User List Empty",
        };
      }

      return getAllUsers.data;
    } catch (err) {
      throw err.message ? err : { message: "fetch users from Api failed" };
    }
  },

  getById: async (id: string) => {
    const res = await axios.get(`http://localhost:3000/users/${id}`);
    return res.data;
  },

  updateInfo: async (id: string, data: any) => {
    const res = await axios.patch(`http://localhost:3000/users/${id}`, data);
    return res.data;
  },

  updatePassword: async (id: string, newPassword: string) => {
    const res = await axios.patch(`http://localhost:3000/users/${id}`, {
      password: newPassword,
    });
    return res.data;
  },
};
