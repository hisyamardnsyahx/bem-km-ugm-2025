import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import type { CreateReport, IssueTypes, MessageSend, ReportGet, ReportResponse, TelegramChatsResponse, TelegramCodeResponse, WorkHours } from '../types/dto/Report';
import type { LinkDeleteResponse, LinkGet, LinkPatch, LinkPatchResponse, LinkPost, LinkPostResponse } from '../types/dto/Link';
import type { AgendaItem, AgendaSync, CalendarList } from '../types/dto/AgendaItem';
import type { UserGet, UserPatch, UserPost } from '../types/dto/User';
import type { UnitGet } from '../types/dto/UnitsGet';
import type { Setting, SettingPatch } from '../types/dto/Setting';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL + '/api',
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const useApi = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const responseInterceptor = api.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          logout();
          navigate('/login');
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(responseInterceptor);
    };
  }, [logout, navigate]);

  return {
    isAuthenticated,
    
    googleLogin: (data: { code?: string; access_token?: string }) => 
      api.post('/auth/google', data),
    
    createPost: (data: { title: string; description: string; type: string; images: string[] }) =>
      api.post('/post', data),

    getKajianPosts: () => api.get('/post/study'),

    getKajianLatestPosts: (params?: { limit?: number; }) => {
      const query = new URLSearchParams();
      if (params?.limit) query.append('limit', params.limit.toString());
      const queryString = query.toString();
      return api.get(`/post/study/latest${queryString ? `?${queryString}` : ''}`);
    },

    getJejakAksiPosts: (params?: { search?: string; page?: number; limit?: number; departmentId?: string }) => {
      const query = new URLSearchParams();
      if (params?.search) query.append('search', params.search);
      if (params?.page) query.append('page', params.page.toString());
      if (params?.limit) query.append('limit', params.limit.toString());
      if (params?.departmentId) query.append('departmentId', params.departmentId);
      const queryString = query.toString();
      return api.get(`/post/documentation${queryString ? `?${queryString}` : ''}`);
    },

    getPostById: (id: string) => api.get(`/post/${id}`),

    updatePost: (id: string, data: { title?: string; description?: string; type?: string; images?: string[] }) =>
      api.patch(`/post/${id}`, data),

    deletePost: (id: string) => api.delete(`/post/${id}`),

    uploadFile: (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      return api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },

    deleteUploadedFile: (filename: string) => api.delete(`/upload/${filename}`),

    getUnits: () => api.get('/department/units') as Promise<{ data: UnitGet[] }>,

    getDepartments: (params?: { unitId?: string }) => {
      const query = new URLSearchParams();
      if (params?.unitId) query.append('unitId', params.unitId);
      const queryString = query.toString();
      return api.get(`/department${queryString ? `?${queryString}` : ''}`);
    },
    addDepartment: (data: { name: string; unit: string; }) => api.post('/department', data),
    updateDepartment: (id: string, data: { name: string; unit: string; }) => api.patch(`/department/${id}`, data),
    deleteDepartment: (id: string) => api.delete(`/department/${id}`),

    createReport: (data: CreateReport) => {
      const formData = new FormData();
      formData.append('type', data.type);
      formData.append('content', data.content);
      formData.append('name', data.name);
      formData.append('faculty', data.faculty);
      formData.append('phone', data.phone);
      formData.append('attachment', data.attachment);
    
      return api.post('/report', formData) as Promise<{ data: ReportResponse}>;
    },

    createReportMessage: (data: MessageSend) => {
      const formData = new FormData();
      formData.append('reportId', data.reportId);
      formData.append('content', data.content);
      formData.append('attachment', data.attachment);
    
      return api.post('/report/message', formData) as Promise<{ data: ReportResponse}>;
    },

    getReportTypes: () => api.get('/report/types') as Promise<{ data: IssueTypes[] }>,
    getWorkHours: () => api.get('/report/working-hours') as Promise<{ data: WorkHours }>,
    setWorkHours: (data: WorkHours) => api.post('/report/working-hours', data) as Promise<{ data: WorkHours }>,
    
    getTelegramChat: () => api.get("/report/telegram-chats") as Promise<{ data:  TelegramChatsResponse }>,
    updateTelegramCode: (code: string, telegramChatId: string) =>
      api.patch(`/report/${code}/telegram-chat`, { telegramChatId }) as Promise<{ data: TelegramCodeResponse }>,
    
    getReportById: (id: string) => api.get(`/report/${id}`) as Promise<{ data: ReportGet}>,
    
    closeReport: (id: string) => api.post(`/report/${id}/close`) as Promise<{ data: ReportResponse}>,

    getLinkTypes: () => api.get('/link/types') as Promise<{ data: string[] }>,

    getLinks: (params?: { type?: string; departmentId?: string; search?: string }) => {
        const query = new URLSearchParams();
        if (params?.type) query.append('type', params.type);
        if (params?.departmentId) query.append('departmentId', params.departmentId);
        if (params?.search) query.append('search', params.search);
        const queryString = query.toString();
        return api.get(`/link${queryString ? `?${queryString}` : ''}`) as Promise<{ data: LinkGet[] }>;
    },

    createLink: (data: LinkPost) =>
        api.post('/link', data) as Promise<{ data: LinkPostResponse }>,
    
    getLinkById: (id: string) => api.get(`/link/${id}`) as Promise<{ data: LinkGet }>,

    updateLink: (id: string, data: LinkPatch) =>
        api.patch(`/link/${id}`, data) as Promise<{ data: LinkPatchResponse }>,

    deleteLink: (id: string) => api.delete(`/link/${id}`) as Promise<{ data: LinkDeleteResponse }>,

    getAgendas: (params?: { start_date?: string; end_date?: string }) => {
      const query = new URLSearchParams();
      if (params?.start_date) query.append('start_date', params.start_date);
      if (params?.end_date) query.append('end_date', params.end_date);
      const queryString = query.toString();
      return api.get(`/agenda${queryString ? `?${queryString}` : ''}`) as Promise<{ data: AgendaItem[] }>;
    },
    updateAgenda: (data: AgendaSync) => api.post(`/agenda/sync`, data) as Promise<{ data: UserGet }>,
    getAgendaCalendar: (access_token: string) =>
      api.get(`/agenda/calendar-list`, { params: { access_token } }) as Promise<{ data: CalendarList[] }>,
    
    getUsers: () => api.get('/user') as Promise<{ data: UserGet[] }>,
    createUser: (data: UserPost) => api.post('/user', data) as Promise<{ data: UserGet }>,
    updateUser: (id: string, data: UserPatch) => api.patch(`/user/${id}`, data) as Promise<{ data: UserGet }>,
    deleteUser: (id: string) => api.delete(`/user/${id}`) as Promise<{ data: UserGet }>,

    getSettings: () => api.get('/settings') as Promise<{ data: Setting[] }>,
    updateSettings: (data: SettingPatch) => api.post('/settings', data) as Promise<{ data: Setting }>,
    getSettingByKey: (key: string) => api.get(`/settings/${key}`) as Promise<{ data: Setting }>,
  };
};
