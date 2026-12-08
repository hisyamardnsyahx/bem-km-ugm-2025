import type { ArticleType } from "../Article";
import type { Department } from "./UnitsGet";

export type ArticleGet = {
  id: string;
  type: ArticleType;
  title: string;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  departmentId: string;
  Department: Department;
  PostMedia?: PostMedia[];
}; 

interface PostMedia {
  id: string;
  posttId: string;
  caption: string | null;
  path: string;
  createdAt: string;
}