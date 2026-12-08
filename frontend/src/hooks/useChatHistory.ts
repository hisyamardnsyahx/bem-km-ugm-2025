import { useState, useEffect } from 'react';
import type { ChatMessage, ConnectionStatus, FormData } from '../types/ChatBot';
import type { IssueTypes } from '../types/dto/Report';

interface ChatState {
  messages: ChatMessage[];
  currentFlow: string;
  currentLayanan: string | null;
  formData: any;
  selectedIssueType: IssueTypes | null;
  currentFormStep: number;
  reportId: string | null;
  connectionStatus: ConnectionStatus;
  reportResponseWait: string | null;
  editingField: keyof FormData | null;
}

const CHAT_HISTORY_KEY = 'chatbot_history';
const REPORT_ID_KEY = 'chatbot_report_id';

export const useChatHistory = () => {
  const [chatHistory, setChatHistory] = useState<ChatState | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);

  // Load chat history from localStorage
  const loadChatHistory = (): ChatState | null => {
    try {
      const savedHistory = localStorage.getItem(CHAT_HISTORY_KEY);
      const savedReportId = localStorage.getItem(REPORT_ID_KEY);
      
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        // Convert timestamp
        parsed.messages = parsed.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
        
        // Set report ID
        if (savedReportId) {
          setReportId(savedReportId);
          parsed.reportId = savedReportId;
        }
        
        return parsed;
      }
      return null;
    } catch (error) {
      console.error('Error loading chat history:', error);
      return null;
    }
  };

  const saveChatHistory = (state: ChatState) => {
    try {
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving chat history:', error);
    }
  };

  const saveReportId = (id: string) => {
    try {
      localStorage.setItem(REPORT_ID_KEY, id);
      setReportId(id);
    } catch (error) {
      console.error('Error saving report ID:', error);
    }
  };

  const clearChatHistory = () => {
    try {
      localStorage.removeItem(CHAT_HISTORY_KEY);
      localStorage.removeItem(REPORT_ID_KEY);
      setChatHistory(null);
      setReportId(null);
    } catch (error) {
      console.error('Error clearing chat history:', error);
    }
  };

  const clearReportId = () => {
    try {
        localStorage.removeItem(REPORT_ID_KEY);
        setReportId(null);
    } catch (error) {
        console.error('Error clearing report ID:', error);
    }
  };

  const hasChatHistory = (): boolean => {
    return localStorage.getItem(CHAT_HISTORY_KEY) !== null;
  };

  useEffect(() => {
    const history = loadChatHistory();
    if (history) {
      setChatHistory(history);
    }
  }, []);

  return {
    chatHistory,
    reportId,
    loadChatHistory,
    saveChatHistory,
    saveReportId,
    clearReportId,
    clearChatHistory,
    hasChatHistory,
    setChatHistory
  };
};