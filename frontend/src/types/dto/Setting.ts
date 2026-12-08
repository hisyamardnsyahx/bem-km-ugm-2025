export interface SettingPatch {
    key: string;
    value: string;
}

export interface Setting {
    id: string;
    key: string;
    value: string;
    createdAt: string;
    updatedAt: string;
}