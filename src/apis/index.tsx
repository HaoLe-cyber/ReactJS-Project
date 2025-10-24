import { BudgetApi } from "./core/budget.api";
import { CategoryApi } from "./core/category.api";
import { CloudinaryApi } from "./core/cloudinary.api";
import { UserApi } from "./core/user.api";

export const Apis = {
  user: UserApi,
  category: CategoryApi,
  cloudinary: CloudinaryApi,
  budget: BudgetApi,
};
