export type UserType = 'BOT' | 'USER' | 'ADMIN';

export interface ChatMessage {
  id: string;
  text: string;
  type: UserType;
  timestamp: Date;
  attachment?: Attachment;
  options?: Option[];
  isOptionsDisabled: boolean;
}

export interface Attachment {
  url: string;
  name?: string;
  type?: string;
}

interface Option {
  label: string;
  content: string;
  isSelected: boolean;
}

export interface ChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FormData {
  name?: string;
  fakultas?: string;
  nomorHP?: string;
  type?: string;
  content?: string;
  kontak?: string;
  attachmentFile?: File;
}

export type EditableFormFields = 'name' | 'fakultas' | 'nomorHP' | 'content' | 'kontak';

export type Layanan = 'Isu' | 'Psikologis';

export type ChatFlow = 
  | 'START'
  | 'SERVICE_SELECTION'
  | 'TOPIC_SELECTION'
  | 'FORM_FILLING'
  | 'FORM_PREVIEW'
  | 'FORM_EDIT'
  | 'FORM_EDITING_FIELD'
  | 'TOPIC_SENT'
  | 'ADMIN_CONNECTION'
  | 'WAITING_FOR_ADMIN'
  | 'LIVE_CHAT'
  | 'LINE_SERVICE'
  | 'END';

export type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'disconnected';