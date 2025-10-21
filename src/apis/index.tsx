import { CategoryApi } from "./core/catagory.api";
import { CloudinaryApi } from "./core/cloudinary.api";
import { UserApi } from "./core/user.api";

export const Apis = {
  user: UserApi,
  category: CategoryApi,
  cloudinary: CloudinaryApi,
};
