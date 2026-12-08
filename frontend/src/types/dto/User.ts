export interface UserRole {
    DEPARTMENT_ADMIN: "DEPARTMENT_ADMIN";
    SUPER_ADMIN: "SUPER_ADMIN";
}

export interface Department {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    unitId: string;
}

export interface UserGet {
    id: string;
    fullname: string;
    email: string;
    username: string;
    password: string;
    role: "DEPARTMENT_ADMIN" | "SUPER_ADMIN";
    createdAt: string;
    updatedAt: string;
    departmentId: string;
    Department: Department;
}

export interface UserPost {
    fullname: string,
    email: string,
    username: string,
    password: string,
    departmentId: string
}

export interface UserPatch {
    fullname: string,
    email: string,
    password: string
}
