export interface TelegramCodeResponse {
    status: string;
}

export interface TelegramChatsResponse {
    chatId: string;
    name: string;
    type: "private" | "group";
}

export interface WorkHours {
    start: string;
    end: string;
}

export interface IssueTypes {
    code: string;
    name: string;
}

export interface CreateReport {
    type: string;
    content: string;
    name: string;
    faculty: string;
    phone: string;
    attachment: File | '';
}

export interface MessageSend {
    reportId: string;
    content: string;
    attachment: File | '';
}

export interface ReportResponse {
    status: "success" | "error";
    message: string;
    reportId: string;
}   

export interface ReportGet {
    id: string;
    content: string;
    isOpen: boolean;
    createdAt: string;
    updatedAt: string;
    name: string;
    faculty: string;
    phone: string;
    departmentId: string;
    Department: Department;
    ReportMedia: ReportMedia[];
    ReportMessage: ReportMessage[];
}

interface Department {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    unitId: string;
    telegramChatId: string;
}

interface ReportMedia {
    id: string;
    path: string;
    createdAt: string;
    reportId: string;
}

interface ReportMessage {
    id: string;
    type: "USER" | "ADMIN";
    content: string;
    attachment: string | null;
    createdAt: string;
    updatedAt: string;
    reportId: string;
}
