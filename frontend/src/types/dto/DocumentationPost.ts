import type { Department } from "./UnitsGet";

export interface DocumentationPost {
  id: string;
  type: "KEGIATAN";
  title: string;
  description: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  date: string;
  departmentId: string;
  Department: Department
}