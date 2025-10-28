export interface UserData {
    id: string;
    fullname: string;
    email: string;
    username: string;
    role: "DEPARTMENT_ADMIN" | "SUPER_ADMIN";
    createdAt: string;
    updatedAt: string;
    departmentId: string;
    Department?: {
        id: string;
        name: string;
        createdAt: string;
        updatedAt: string;
        unitId: string;
    };
}
