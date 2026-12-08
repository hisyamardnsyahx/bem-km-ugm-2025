export type ArticleType = "KEGIATAN" | "KAJIAN" | "PROFIL";

export interface Article {
  id: string;
  type: ArticleType;
  title: string;
  description: string;
  date: string;
  department: string;
  departmentId?: string;
  imageUrl?: string;
} 