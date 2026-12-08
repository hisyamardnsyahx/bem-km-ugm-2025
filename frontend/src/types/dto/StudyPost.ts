export interface StudyPost {
  id: string;
  type: "KAJIAN";
  title: string;
  description: string;
  date: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  Department: Department;
}
  
export interface Department {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  unitId: string;
  telegramChatId: string;
}
  
export interface StudyPosts {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  posts: StudyPost[];
}