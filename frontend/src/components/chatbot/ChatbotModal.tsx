import React, { useState, useRef, useEffect } from 'react';
import { useApi } from '../../api/useApi';
import majestIconsSend from '../../assets/chatbot/majesticons_send.svg';
import { type CreateReport, type IssueTypes } from '../../types/dto/Report';
import { getImageURL } from '../../utils/imageConfig';
import { useChatHistory } from '../../hooks/useChatHistory';
import type { Attachment, ChatbotModalProps, ChatFlow, ChatMessage, ConnectionStatus, EditableFormFields, FormData, Layanan, UserType } from '../../types/ChatBot';
import {
  REPORT_TYPES,
  PSY_TYPES,
  INITIAL_MESSAGES,
  BOT_REPLIES,
  BOT_OPTIONS,
  FORM_PROMPTS,
  LINE,
  HIDDEN_PREFIX
} from './constant';
import { sanitizeUrl } from '../../utils/htmlUtils';

export const ChatbotModal: React.FC<ChatbotModalProps> = ({ isOpen, onClose }) => {

  const api = useApi();
  const {
    loadChatHistory,
    saveChatHistory,
    saveReportId,
    clearChatHistory,
    clearReportId,
    hasChatHistory
  } = useChatHistory();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const [inputMessage, setInputMessage] = useState('');
  const [currentFlow, setCurrentFlow] = useState<ChatFlow>('START');
  const [currentLayanan, setCurrentLayanan] = useState<Layanan | null>(null);
  const [formData, setFormData] = useState<FormData>({});
  const [selectedIssueType, setSelectedIssueType] = useState<IssueTypes | null>(null);
  const [currentFormStep, setCurrentFormStep] = useState(0);
  const [reportId, setReportId] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle');
  const [attachmentFile, setAttachmentFile] = useState<File | undefined>(undefined);
  const [isMaximized, setIsMaximized] = useState(false);

  const [reportResponseWait, setReportResponseWait] = useState<string | null>(null);

  const [chatTopic, setChatTopic] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<EditableFormFields | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reportTypes: IssueTypes[] = REPORT_TYPES;
  const psyTypes: IssueTypes[] = PSY_TYPES;

  useEffect(() => {
    if (isOpen && hasChatHistory()) {
      const history = loadChatHistory();
      if (history) {
        setMessages(history.messages);
        setCurrentFlow(history.currentFlow as ChatFlow);
        setCurrentLayanan(history.currentLayanan as Layanan);
        setFormData(history.formData);
        setSelectedIssueType(history.selectedIssueType);
        setCurrentFormStep(history.currentFormStep);
        setReportId(history.reportId);
        setConnectionStatus(history.connectionStatus);
        setEditingField(history.editingField as EditableFormFields || null);
        setReportResponseWait(history.reportResponseWait || null);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 3 * 24;
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [inputMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveCurrentState = () => {
    const currentState = {
      messages: messages,
      currentFlow,
      currentLayanan,
      formData,
      selectedIssueType,
      currentFormStep,
      reportId,
      connectionStatus,
      editingField: editingField,
      reportResponseWait,
    };
    saveChatHistory(currentState);
  };

  useEffect(() => {
    if (messages.length > 1) {
      saveCurrentState();
    }
  }, [messages]);

  const isWorkingHours = async (): Promise<boolean> => {
    try {
      const nowStr = new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" });
      const now = new Date(nowStr);
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const res = await api.getWorkHours();
      const workHours = res.data;

      if (!workHours?.start || !workHours?.end) {
        return false;
      }

      const reportWait = await api.getSettingByKey('report_response_wait');
      setReportResponseWait(reportWait.data.value || null);
      
      const [startHour, startMinute] = workHours.start.split(":").map(Number);
      const [endHour, endMinute] = workHours.end.split(":").map(Number);

      const startMinutes = startHour * 60 + startMinute;
      const endMinutes = endHour * 60 + endMinute;

      return currentMinutes >= startMinutes && currentMinutes < endMinutes;
    } catch (error) {
      console.error("Gagal cek jam kerja:", error);
      return false;
    }
  };



  const addBotMessage = (text: string, options?: string[], attachment?: Attachment) => {
    const botMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      type: 'BOT',
      timestamp: new Date(),
      options: options ? options.map((opt, index) => ({
        label: (index + 1).toString(),
        content: opt,
        isSelected: false
      })) : undefined,
      ...(attachment && {
        attachment: {
          url: attachment.url || '',
          name: attachment.name,
          type: attachment.type
        }
      }),
      isOptionsDisabled: false
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const addUserMessage = (text: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      type: 'USER',
      timestamp: new Date(),
      isOptionsDisabled: false
    };
    setMessages(prev => [...prev, userMessage]);
  };

  const checkForAdminResponse = async (reportId: string | null) => {
    if (!reportId) return;

    try {
      const report = await api.getReportById(reportId);
      const messages = report.data.ReportMessage;

      const hasAdminMessage = messages.some(msg => msg.type === 'ADMIN');

      if (hasAdminMessage) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }

        setConnectionStatus('connected');
        setCurrentFlow('LIVE_CHAT');

        addBotMessage(BOT_REPLIES.ADMIN_CONNECT_SUCCESS);

        const adminMessages = messages.filter(msg => msg.type === 'ADMIN');
        const filteredMessages = adminMessages.filter(msg => !msg.content.startsWith(HIDDEN_PREFIX));

        const thisMessages = filteredMessages.map(msg => {
          const rawUrl = msg.attachment ? getImageURL(msg.attachment) || msg.attachment : undefined;
          const safeAttachmentUrl = sanitizeUrl(rawUrl);

          return {
            id: msg.id,
            text: msg.content,
            attachment: msg.attachment ? {
              url: safeAttachmentUrl,
              name: msg.attachment,
              type: ['.png', '.jpg', '.jpeg'].some(ext =>
                msg.attachment?.toLowerCase().endsWith(ext)
              ) ? 'image/' : 'file/',
            } : undefined,
            type: msg.type,
            timestamp: new Date(msg.createdAt),
            isOptionsDisabled: true,
          }
        });

        const newMessages = [thisMessages[0]];
        setTimeout(() => {
          setMessages(prev => [...prev, ...newMessages]);
          saveCurrentState();
        }, 1000);
      }
    } catch (error) {
      console.error('❌ Error checking for admin response:', error);
    }
  };

  const handleFlowProgression = async (userInput: string, attachmentFile?: File) => {
    switch (currentFlow) {
      case 'START':
        if (userInput === '1' || userInput.toLowerCase().includes('ya')) {
          setCurrentFlow('SERVICE_SELECTION');
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.SERVICE_SELECTION, BOT_OPTIONS.SERVICE);
          }, 500);
        } else if (userInput === '2' || userInput.toLowerCase().includes('tidak')) {
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.GOODBYE_PROMPT, BOT_OPTIONS.RESTART);
            setCurrentFlow('END');
          }, 500);
        }
        break;

      case 'SERVICE_SELECTION':
        if (userInput === '1' || userInput.toLowerCase().includes('isu')) {
          // setCurrentLayanan('Isu');
          // addBotMessage(BOT_REPLIES.ISSUE_TOPIC_SELECTION, BOT_OPTIONS.ISSUE_TOPICS);
          addBotMessage(BOT_REPLIES.ERROR_NOT_AVAILABLE);
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.SERVICE_SELECTION_ALT, BOT_OPTIONS.SERVICE);
          }, 500);
        } else if (userInput === '2' || userInput.toLowerCase().includes('psikologis')) {
          setCurrentLayanan('Psikologis');
          addBotMessage(BOT_REPLIES.PSYCHOLOGY_TOPIC_SELECTION, BOT_OPTIONS.PSYCHOLOGY_TOPICS);
          setCurrentFlow('TOPIC_SELECTION');
        }
        // setCurrentFlow('TOPIC_SELECTION');
        break;

      case 'TOPIC_SELECTION':
        if (userInput === '6' || userInput.toLowerCase().includes('akhiri sesi')) {
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.GOODBYE_PROMPT, BOT_OPTIONS.RESTART);
            setCurrentFlow('END');
          }, 500);
          return;
        }
        let issue: IssueTypes;
        if (currentLayanan === 'Isu') {
          issue = reportTypes[parseInt(userInput) - 1] || userInput;
          setSelectedIssueType(issue);
          setFormData(prev => ({ ...prev, type: issue.code }));
        } else {
          const topic = BOT_OPTIONS.PSYCHOLOGY_TOPICS[parseInt(userInput) - 1];
          setChatTopic(topic);

          issue = psyTypes[0];
          setSelectedIssueType(issue);
          setFormData(prev => ({ ...prev, type: issue.code }));
        }
        setCurrentFlow('FORM_FILLING');
        setCurrentFormStep(0);
        setTimeout(() => {
          addBotMessage(
            currentLayanan === 'Isu'
              ? BOT_REPLIES.ISSUE_FORM_START
              : BOT_REPLIES.PSYCHOLOGY_FORM_START
          );
        }, 500);
        break;

      case 'FORM_FILLING':
        if (currentLayanan === 'Isu') {
          handleFormFilling(userInput, attachmentFile);
        } else {
          handlePsychologicalForm(userInput);
        }
        break;

      case 'FORM_PREVIEW':
        if (userInput === '1' || userInput.toLowerCase().includes('kirim')) {
          const reportData: CreateReport = {
            type: formData.type || '',
            content: currentLayanan === 'Isu' ? formData.content || '' : formData.content || '',
            attachment: formData?.attachmentFile || '', // Gunakan file langsung
            name: formData.name || 'Anonim',
            faculty: currentLayanan === 'Isu' ? formData.fakultas || '' : '',
            phone: currentLayanan === 'Isu' ? formData.nomorHP || '' : formData.kontak || ''
          };
          try {
            const response = await api.createReport(reportData);
            const newReportId = response.data.reportId;

            setReportId(newReportId);
            saveReportId(newReportId);
            setCurrentFlow('TOPIC_SENT');
            saveCurrentState();

            addBotMessage(
              currentLayanan === 'Isu'
                ? BOT_REPLIES.ISSUE_REPORT_SENT
                : BOT_REPLIES.PSYCHOLOGY_REPORT_SENT
            );

            checkWorkingHours();

          } catch (error) {
            console.error('Error creating report:', error);
            addBotMessage(BOT_REPLIES.ERROR_REPORT_FAILED);
          }
        } else if (userInput === '2' || userInput.toLowerCase().includes('edit')) {
          setCurrentFlow('FORM_EDIT');
          saveCurrentState();
          setTimeout(() => {
            addBotMessage(
              currentLayanan === 'Isu'
                ? BOT_REPLIES.ISSUE_FORM_EDIT
                : BOT_REPLIES.PSYCHOLOGY_FORM_EDIT,
              currentLayanan === 'Isu'
                ? BOT_OPTIONS.ISSUE_EDIT
                : BOT_OPTIONS.PSYCHOLOGY_EDIT
            );
          }, 500);
        }
        break;

      case 'FORM_EDIT':
        const isIssueService = currentLayanan === 'Isu';
        const editOptions = isIssueService ? BOT_OPTIONS.ISSUE_EDIT : BOT_OPTIONS.PSYCHOLOGY_EDIT;
        const selectedOption = editOptions[parseInt(userInput) - 1];

        if (selectedOption && selectedOption.includes('Selesai')) {
          handleShowPreview(formData);
          break;
        }

        const fieldMap = isIssueService
          ? { 'Nama': 'name', 'Fakultas': 'fakultas', 'Nomor HP': 'nomorHP', 'Laporan': 'content' }
          : { 'Nama': 'name', 'Kontak': 'kontak', 'Cerita': 'content' }
        
        const fieldKey = fieldMap[selectedOption as keyof typeof fieldMap];
        if (fieldKey) {
          setEditingField(fieldKey as EditableFormFields);
          setCurrentFlow('FORM_EDITING_FIELD');
          saveCurrentState();
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.FIELD_EDIT_PROMPT(selectedOption.toLowerCase()));
          }, 500);
        } else {
          addBotMessage("Pilihan tidak valid. Silakan pilih nomor dari daftar.");
        }
        break;
    
      case 'FORM_EDITING_FIELD':
        if (editingField) {
          const updates: Partial<FormData> = {};

          if (userInput.trim()) {
            updates[editingField] = userInput;
          }
        
          if (editingField === 'content' && attachmentFile) {
            updates.attachmentFile = attachmentFile;
          }
        
          const updatedFormData = { ...formData, ...updates };
          setFormData(updatedFormData);
          
          const fieldNameMap = {
              name: 'Nama', fakultas: 'Fakultas', nomorHP: 'Nomor HP',
              content: 'Laporan', kontak: 'Kontak', cerita: 'Cerita',
          };
          const friendlyName = fieldNameMap[editingField as keyof typeof fieldNameMap] || 'Data';
          
          addBotMessage(BOT_REPLIES.FIELD_EDIT_SUCCESS(friendlyName));
          
          setEditingField(null);
          setCurrentFlow('FORM_EDIT');

          setTimeout(() => {
            addBotMessage(
              currentLayanan === 'Isu'
                ? BOT_REPLIES.ISSUE_FORM_EDIT
                : BOT_REPLIES.PSYCHOLOGY_FORM_EDIT,
              currentLayanan === 'Isu'
                ? BOT_OPTIONS.ISSUE_EDIT
                : BOT_OPTIONS.PSYCHOLOGY_EDIT
            );
          }, 1000);
        }
        break;

      case 'ADMIN_CONNECTION':
        if (userInput === '1' || userInput.toLowerCase().includes('ya')) {
          setCurrentFlow('WAITING_FOR_ADMIN');
          saveCurrentState();
          setConnectionStatus('connecting');

          addBotMessage(BOT_REPLIES.ADMIN_CONNECTING(reportResponseWait || '5'));

          const parsed = parseInt(reportResponseWait || '3', 10);

          const minutes = Number.isFinite(parsed) ? Math.max(1, Math.min(60, parsed)) : 3;
          const timeoutMs = minutes * 60 * 1000;

          try {
            const hookMessage = `${HIDDEN_PREFIX} *${formData.name === '-' ? 'Anonim' : formData.name}* ${currentLayanan === 'Isu' ? 'ingin membahas laporan lebih lanjut' : 'ingin berkonsultasi tentang ' + chatTopic}, reply untuk menghubungkan.`;
            await api.createReportMessage({
              reportId: reportId || '',
              content: hookMessage,
              attachment: '' // Kosong karena tidak ada attachment
            });

            intervalRef.current = setInterval(() => checkForAdminResponse(reportId || null), 5000);
          } catch (error) {
            addBotMessage(BOT_REPLIES.ERROR_CONNECT_ADMIN_FAILED);
            return;
          }

          setTimeout(() => {
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }

            if (connectionStatus === 'connecting') {
              setConnectionStatus('disconnected');
              addBotMessage(BOT_REPLIES.ADMIN_UNAVAILABLE_TIMEOUT);
              setCurrentFlow('END');
              saveCurrentState();
            }
          }, timeoutMs);

        } else if (userInput === '2' || userInput.toLowerCase().includes('tidak')) {
          const hookMessage = `${HIDDEN_PREFIX} *${formData.name === '-' ? 'Anonim' : formData.name}* tidak ingin melanjutkan pembahasan secara langsung.`;
          await api.createReportMessage({
            reportId: reportId || '',
            content: hookMessage,
            attachment: '' // Kosong karena tidak ada attachment
          });

          if (currentLayanan === 'Psikologis') {
            await loadLineSettings();
            addBotMessage(BOT_REPLIES.LINE_SERVICE_PROMPT(), BOT_OPTIONS.LINE_SERVICE);
            setCurrentFlow('LINE_SERVICE');
            saveCurrentState();
          } else {
            setTimeout(() => {
              addBotMessage(BOT_REPLIES.CLOSING_STATEMENT_SUCCESS, BOT_OPTIONS.RESTART)
              setCurrentFlow('END')
              saveCurrentState()
            }, 1000);
          }
        }
        break;

      case 'LIVE_CHAT':
        // ditangani oleh handleSendMessage
        break;

      case 'LINE_SERVICE':
        if (userInput === '2') {
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.CLOSING_STATEMENT_SUCCESS, BOT_OPTIONS.RESTART);
            saveCurrentState();
            setCurrentFlow('END');
          }, 1000);
        }
        break;

      case 'END':
        if (userInput === '1') {
          setMessages(INITIAL_MESSAGES);
          setCurrentFlow('START');
          setCurrentLayanan(null);
          setFormData({});
          setSelectedIssueType(null);
          setCurrentFormStep(0);
          setReportId(null);
          setConnectionStatus('idle');
          clearChatHistory();
        }
        break;
    }
  };

  // Polling pesan baru di LIVE_CHAT
  useEffect(() => {
    if (currentFlow === 'LIVE_CHAT' && reportId) {
      const interval = setInterval(async () => {
        try {
          const report = await api.getReportById(reportId);
          const apiMessages = report.data.ReportMessage;
          const adminMessages = apiMessages.filter(msg => msg.type === 'ADMIN');

          const existingMessageIds = new Set(messages.map(msg => msg.id));
          const filteredMessages = adminMessages.filter(msg => !msg.content.startsWith(HIDDEN_PREFIX));

          const newMessages = filteredMessages
            .filter(apiMsg => !existingMessageIds.has(apiMsg.id))
            .map(msg => {
              const rawUrl = msg.attachment ? getImageURL(msg.attachment) || msg.attachment : undefined;
              const safeAttachmentUrl = sanitizeUrl(rawUrl);

              return {
                id: msg.id,
                text: msg.content,
                attachment: msg.attachment ? {
                  url: safeAttachmentUrl,
                  name: msg.attachment,
                  type: ['.png', '.jpg', '.jpeg'].some(ext =>
                    msg.attachment?.toLowerCase().endsWith(ext)
                  ) ? 'image/' : 'file/',
                } : undefined,
                type: msg.type,
                timestamp: new Date(msg.createdAt),
                isOptionsDisabled: true,
              }
            });

          if (newMessages.length > 0) {
            if (connectionStatus !== 'connected' && newMessages.some(m => m.type === 'ADMIN')) {
              setConnectionStatus('connected');
              setCurrentFlow('LIVE_CHAT');
            }

            setMessages(prevMessages => [...prevMessages, ...newMessages]);
            saveCurrentState();
          }

        } catch (error) {
          console.error('Error fetching report:', error);
          setConnectionStatus('disconnected');
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentFlow, reportId, messages]);

  const loadLineSettings = async () => {
    try {
      const lineIdSetting = await api.getSettingByKey('line_id');
      if (lineIdSetting.data.value) {
        LINE.setId(lineIdSetting.data.value);
      }
    } catch (error) {
      console.error('Error loading LINE settings:', error);
    }
  };

  const checkWorkingHours = async () => {
    await loadLineSettings();
    
    if (await isWorkingHours()) {
      const hours = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setTimeout(() => {
        addBotMessage(BOT_REPLIES.ADMIN_CONNECT_PROMPT(hours), BOT_OPTIONS.ADMIN_CONNECT);

        setCurrentFlow('ADMIN_CONNECTION');
        saveCurrentState();
      }, 1000);
    } else {
      const hours = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setTimeout(() => {
        addBotMessage(BOT_REPLIES.ADMIN_OUTSIDE_HOURS(hours));
      }, 1000);
      if (currentLayanan === 'Psikologis') {
        setTimeout(async () => {
          await loadLineSettings();
          addBotMessage(BOT_REPLIES.LINE_SERVICE_PROMPT(), BOT_OPTIONS.LINE_SERVICE);
          setCurrentFlow('LINE_SERVICE');
        }, 2000);
      } else if (currentLayanan === 'Isu') {
        setTimeout(() => {
          addBotMessage(BOT_REPLIES.CLOSING_STATEMENT_SUCCESS, BOT_OPTIONS.RESTART);
          setCurrentFlow('END');
        }, 2000);
      }
      saveCurrentState();
    }
  }

  const handleFormFilling = (userInput: string, attachmentFile?: File) => {
    const steps = ['name', 'fakultas', 'nomorHP', 'laporan'];
    const currentStep = steps[currentFormStep];
    
    if (currentStep !== 'laporan') {
        setFormData(prev => ({ ...prev, [currentStep]: userInput }));
    }

    if (currentFormStep < steps.length - 1) {
      setCurrentFormStep(prev => prev + 1);
      setTimeout(() => {
        const nextPrompts = {
          name: FORM_PROMPTS.ISSUE.name,
          fakultas: FORM_PROMPTS.ISSUE.fakultas(selectedIssueType?.code),
          nomorHP: FORM_PROMPTS.ISSUE.nomorHP,
        };
        addBotMessage(nextPrompts[steps[currentFormStep] as keyof typeof nextPrompts]);
      }, 1000);
    } else {
      const finalFormData = { 
        ...formData, 
        content: userInput, 
        ...(attachmentFile && { attachmentFile: attachmentFile }) // Simpan file langsung
      };
      setFormData(finalFormData);
      setTimeout(() => handleShowPreview(finalFormData), 500);
    }
  };

  const handlePsychologicalForm = (userInput: string) => {
    const steps = ['name', 'kontak', 'cerita'];
    const currentStep = steps[currentFormStep];

    if (currentStep !== 'cerita') {
        setFormData(prev => ({ ...prev, [currentStep]: userInput }));
    }

    if (currentFormStep < steps.length - 1) {
      setCurrentFormStep(prev => prev + 1);
      setTimeout(() => {
        const nextPrompts = {
          name: FORM_PROMPTS.PSYCHOLOGY.name,
          kontak: FORM_PROMPTS.PSYCHOLOGY.kontak
        };
        addBotMessage(nextPrompts[steps[currentFormStep] as keyof typeof nextPrompts]);
      }, 1000);
    } else {
      const finalFormData = { ...formData, content: userInput };
      setFormData(finalFormData);
      setTimeout(() => handleShowPreview(finalFormData), 500);
    }
  };

  const handleShowPreview = (currentData: FormData) => {
    let preview: string;
    let attachment: Attachment | undefined;
    const caption = `🤔Udah oke belum?\n\n1. Kirim sekarang! ✅\n2. Mau edit dulu ✏️`;

    if (currentLayanan === 'Isu') {
      preview = `📨 Yeay! Ini rangkuman laporan kamu:\n\n` +
        `• Nama: ${currentData.name || 'Anonim'}\n` +
        `• Fakultas/Prodi: ${currentData.fakultas}\n` +
        `• Nomor HP: ${currentData.nomorHP || 'Tidak disediakan'}\n` +
        `• Jenis Isu: ${selectedIssueType?.name}\n` +
        `• Laporan: ${currentData.content}\n`;

      // Tampilkan preview file jika ada
      if (currentData.attachmentFile) {
        const file = currentData.attachmentFile;
        attachment = {
          url: URL.createObjectURL(file),
          name: file.name,
          type: file.type
        };
      }
    } else {
      preview = `📨 Yeay! Ini rangkuman ceritamu:\n\n` +
        `• Nama: ${currentData.name || 'Anonim'}\n` +
        `• Kontak: ${currentData.kontak || 'Tidak disediakan'}\n` +
        `• Cerita Kamu: ${currentData.content}\n`;
    }

    addBotMessage(preview, undefined, attachment);
    setTimeout(() => {
      addBotMessage(caption, BOT_OPTIONS.FORM_PREVIEW);
    }, 500);
    setCurrentFlow('FORM_PREVIEW');
    saveCurrentState();
  };

  const addMessage = (text: string, type: UserType, attachmentFile?: File) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      type,
      timestamp: new Date(),
      isOptionsDisabled: false,
      ...(attachmentFile && {
        attachment: {
          url: URL.createObjectURL(attachmentFile),
          name: attachmentFile.name,
          type: attachmentFile.type
        }
      }),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentFile(file);
    }
  };

  const removeAttachment = () => {
    setAttachmentFile(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && !attachmentFile) return;

    if (inputMessage.trim() === '/exit') {
      if (currentFlow === 'LIVE_CHAT') {
        setConnectionStatus('idle');

        const hookMessage = `${HIDDEN_PREFIX} *${formData.name === '-' ? 'Anonim' : formData.name}* telah mengakhiri sesi.`;
        await api.createReportMessage({
          reportId: reportId || '',
          content: hookMessage,
          attachment: ''
        });

        try {
          await api.closeReport(reportId || "");
        } catch (error) {
          console.warn("Gagal close report:", error);
        }

        clearReportId();
        
        setMessages(loadChatHistory()?.messages || []);
        
        setTimeout(() => {
          addBotMessage(BOT_REPLIES.LIVE_CHAT_EXIT);
        }, 1000);
        
        if (currentLayanan === 'Psikologis') {
          setTimeout(() => {
            addBotMessage(BOT_REPLIES.LINE_SERVICE_PROMPT(), BOT_OPTIONS.LINE_SERVICE);
            setCurrentFlow('LINE_SERVICE');
            saveCurrentState();
          }, 2000);
        } else if (currentLayanan === 'Isu') {
          setTimeout(() => {
            setCurrentFlow('END');
            addBotMessage(BOT_REPLIES.CLOSING_STATEMENT_SUCCESS, BOT_OPTIONS.RESTART);
            saveCurrentState();
          }, 2000);
        }

        setInputMessage('');
        return;
      }
    }

    const messageText = inputMessage.trim();
    addMessage(messageText, 'USER', attachmentFile);

    setInputMessage('');
    const currentAttachment = attachmentFile;
    removeAttachment();

    if (currentFlow === 'LIVE_CHAT') {
      if (reportId) {
        try {
          await api.createReportMessage({
            reportId: reportId,
            content: messageText,
            attachment: currentAttachment || '' // Kirim file langsung atau string kosong
          });
        } catch (error) {
          console.error('Error sending message:', error);
          addBotMessage(BOT_REPLIES.ERROR_SEND_MESSAGE);
        }
      }
    } else {
      setTimeout(() => handleFlowProgression(messageText, currentAttachment), 500);
    }
  };

  const handleOptionClick = (messageId: string, optionIndex: number) => {
    const selectedOption = messages.find(m => m.id === messageId)?.options?.[optionIndex];

    setMessages(prevMessages =>
      prevMessages.map(msg => {
        if (msg.id === messageId && msg.options) {
          return {
            ...msg,
            options: msg.options.map((opt, idx) => ({
              ...opt,
              isSelected: idx === optionIndex
            })),
            isOptionsDisabled: true
          };
        }
        return msg;
      })
    );

    if (selectedOption) {
      addUserMessage(selectedOption.label);
      setTimeout(() => {
        handleFlowProgression(selectedOption.label);
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };
  
  const handleCancelConnection = async () => {
    if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
    }

    setConnectionStatus('idle');
    addBotMessage('Oke, permintaan untuk terhubung dengan admin telah dibatalkan.');
    
    try {
        const hookMessage = `${HIDDEN_PREFIX} *${formData.name === '-' ? 'Anonim' : formData.name}* telah membatalkan permintaan koneksi.`;
        await api.createReportMessage({
            reportId: reportId || '',
            content: hookMessage,
            attachment: ''
        });

        await api.closeReport(reportId || '')

        clearReportId();
    } catch (error) {
        console.error('Gagal mengirim pesan pembatalan ke admin:', error);
    }
    
    if (currentLayanan === 'Psikologis') {
        setTimeout(async () => {
            await loadLineSettings();
            addBotMessage(BOT_REPLIES.LINE_SERVICE_PROMPT(), BOT_OPTIONS.LINE_SERVICE);
            setCurrentFlow('LINE_SERVICE');
            saveCurrentState();
        }, 1500);
    } else {
        setTimeout(() => {
            addBotMessage(BOT_REPLIES.CLOSING_STATEMENT_SUCCESS, BOT_OPTIONS.RESTART);
            setCurrentFlow('END');
            saveCurrentState();
        }, 1500);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 z-[1500] transition-all duration-300 ${isMaximized ? 'w-[calc(100%-2rem)] sm:w-[600px] h-[calc(80vh)]' : 'w-[calc(100%-2rem)] sm:w-[400px] h-[500px] sm:h-[calc(100-3rem)]'}`}
      style={{
        animation: 'slideUp 0.3s ease-out'
      }}
    >
      <div
        className="bg-[#1B1B1B] rounded-[30px] p-6 w-full h-full overflow-hidden flex flex-col"
        style={{
          boxShadow: '0px 0px 15px 0px rgba(0, 0, 0, 0.25)',
          border: '5px solid #D3B06D'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
         <div
            className="flex items-center gap-3 bg-[rgba(90,90,90,0.25)] rounded-[20px] px-4 py-3 h-12"
            style={{
              boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.15)'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="flex-shrink-0">
              <path d="M15.75 0H5.53C3.55 0 1.63 0.98 0.665 2.7C0.0825 3.74 -0.127 4.97 0.0733 6.18C0.273 7.39 0.868 8.48 1.75 9.26V14.51C1.75 15.29 2.71 15.68 3.24 15.14L7.88 10.64H15.53C18.2 10.64 20.65 8.79 21.17 6.3C21.89 2.98 19.21 0 15.75 0ZM23.03 12.39H12.61C9.94 12.39 7.46 14.24 6.97 16.73C6.79 17.42 6.81 18.15 7.03 18.83C7.25 19.51 7.8 20.11 8.28 20.58C8.76 21.05 9.41 21.36 10.13 21.56C10.85 21.76 11.62 21.84 12.26 21.84H20.35L25.11 27.93C25.23 28.05 25.39 28.12 25.56 28.14C25.73 28.16 25.9 28.13 26.05 28.05C26.2 27.97 26.32 27.85 26.41 27.7C26.5 27.55 26.54 27.38 26.54 27.21V21.68C27.7 20.73 28.35 19.3 28.35 17.52C28.35 16.34 27.89 15.21 27.07 14.39C26.25 13.57 25.12 13.11 23.94 13.11Z" fill="#E6CD96" />
            </svg>
            <span className="text-[#E6CD96] font-['Cromlin-Regular'] text-[20px] font-normal leading-tight tracking-[-2.2%]">
              Sapa BEM
            </span>
          </div>

          <div className="flex items-center">
            <button
              onClick={toggleMaximize}
              className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-[rgba(90,90,90,0.25)] active:scale-95 cursor-pointer"
            >
              {
                isMaximized ?
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.40002 14.4558H5.26652C6.44468 14.4558 7.39976 15.3727 7.39976 16.5038V20.5999M7.40002 1.3999V5.49598C7.40002 6.62708 6.44494 7.54402 5.26678 7.54402H1.40029M20.6 14.4558H16.7335C15.5554 14.4558 14.6003 15.3727 14.6003 16.5038V20.5999M14.6 1.3999V5.49598C14.6 6.62708 15.5551 7.54402 16.7333 7.54402H20.5998" stroke="#DBBA7B" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                :
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8V6C3 4.34315 4.34315 3 6 3H8M3 16V18C3 19.6569 4.34315 21 6 21H8M16 3H18C19.6569 3 21 4.34315 21 6V8M16 21H18C19.6569 21 21 19.6569 21 18V16" stroke="#DBBA7B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            </button>
            <button
              onClick={onClose}
              className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-[rgba(90,90,90,0.25)] active:scale-95 cursor-pointer"
            >
              <svg width="24" height="14" viewBox="0 0 35 16" fill="none">
                <path d="M2 2L17.5 14L33 2" stroke="#DBBA7B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-grow overflow-y-auto pr-3 scrollbar-hide mb-4 transition-all duration-300">
          <div className="space-y-5">
            {messages.map((message) => (
              <div key={message.id} className="flex gap-3">
                {message.type === 'BOT' && (
                  <div className="flex flex-col gap-2.5 w-[43.5px]">
                    <div
                      className="w-full h-[43px] rounded-[26px] flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(90deg, #D0AF6F 0%, #BC9A56 100%)'
                      }}
                    >
                      <svg width="22" height="27" viewBox="0 0 22 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.9752 16.125C19.3723 16.125 19.7654 16.2032 20.1322 16.3551C20.4991 16.5071 20.8324 16.7298 21.1131 17.0105C21.3939 17.2913 21.6166 17.6246 21.7685 17.9914C21.9205 18.3582 21.9987 18.7514 21.9987 19.1484V20.3632C21.9988 21.0896 21.842 21.8074 21.5389 22.4675C21.2357 23.1275 20.7935 23.7143 20.2424 24.1875C18.1394 25.9935 15.1281 26.875 11.2446 26.875C7.36119 26.875 4.35387 25.9935 2.25494 24.1875C1.70462 23.7146 1.26292 23.1285 0.960034 22.4691C0.65715 21.8098 0.500228 21.0928 0.5 20.3672V19.1471C0.500356 18.3455 0.819053 17.5768 1.38602 17.0101C1.95298 16.4434 2.7218 16.125 3.52344 16.125H18.9752ZM11.2446 0C11.4882 1.02701e-05 11.7235 0.0882073 11.907 0.248281C12.0905 0.408354 12.2099 0.629475 12.243 0.87075L12.2524 1.00781L12.2511 2.01428H16.9542C17.7561 2.01428 18.5251 2.33282 19.0921 2.89983C19.6591 3.46683 19.9777 4.23585 19.9777 5.03772V11.0913C19.9777 11.8932 19.6591 12.6622 19.0921 13.2292C18.5251 13.7962 17.7561 14.1147 16.9542 14.1147H5.53234C4.73048 14.1147 3.96145 13.7962 3.39445 13.2292C2.82745 12.6622 2.50891 11.8932 2.50891 11.0913V5.03906C2.50891 4.64191 2.58715 4.24864 2.73918 3.88173C2.89121 3.51482 3.11403 3.18146 3.39493 2.90069C3.67582 2.61992 4.00928 2.39725 4.37626 2.24538C4.74323 2.09352 5.13653 2.01545 5.53369 2.01562L10.2368 2.01428V1.00781C10.2369 0.764073 10.3253 0.528611 10.4856 0.345041C10.6459 0.16147 10.8674 0.0422298 11.1089 0.00940621L11.2446 0ZM8.21984 6.04688C7.99379 6.03783 7.76824 6.07454 7.55672 6.15481C7.3452 6.23507 7.15208 6.35724 6.98894 6.51398C6.8258 6.67072 6.69601 6.85881 6.60735 7.06694C6.51868 7.27508 6.47298 7.49898 6.47298 7.72522C6.47298 7.95145 6.51868 8.17536 6.60735 8.38349C6.69601 8.59163 6.8258 8.77971 6.98894 8.93645C7.15208 9.09319 7.3452 9.21536 7.55672 9.29563C7.76824 9.3759 7.99379 9.41261 8.21984 9.40356C8.65335 9.38621 9.06332 9.2018 9.3639 8.88895C9.66449 8.57609 9.83236 8.15907 9.83236 7.72522C9.83236 7.29137 9.66449 6.87434 9.3639 6.56149C9.06332 6.24864 8.65335 6.06423 8.21984 6.04688ZM14.2573 6.04688C14.0313 6.03783 13.8057 6.07454 13.5942 6.15481C13.3827 6.23507 13.1896 6.35724 13.0264 6.51398C12.8633 6.67072 12.7335 6.85881 12.6448 7.06694C12.5562 7.27508 12.5104 7.49898 12.5104 7.72522C12.5104 7.95145 12.5562 8.17536 12.6448 8.38349C12.7335 8.59163 12.8633 8.77971 13.0264 8.93645C13.1896 9.09319 13.3827 9.21536 13.5942 9.29563C13.8057 9.3759 14.0313 9.41261 14.2573 9.40356C14.6908 9.38621 15.1008 9.2018 15.4014 8.88895C15.702 8.57609 15.8698 8.15907 15.8698 7.72522C15.8698 7.29137 15.702 6.87434 15.4014 6.56149C15.1008 6.24864 14.6908 6.06423 14.2573 6.04688Z" fill="#202020" />
                      </svg>
                    </div>
                  </div>
                )}

                {message.type === 'ADMIN' && (
                  <div className="flex flex-col gap-2.5 w-[43.5px]">
                    <div
                      className="w-full h-[43px] rounded-[26px] flex items-center justify-center p-1"
                      style={{
                        background: 'linear-gradient(90deg, #D0AF6F 0%, #BC9A56 100%)'
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" version="1.1">
                        <path d="M529.066667 102.4C745.847467 102.4 921.6 278.152533 921.6 494.933333S745.847467 887.466667 529.066667 887.466667c-44.032 0-87.176533-7.2704-128-21.367467a34.133333 34.133333 0 0 1 22.2208-64.512c33.723733 11.605333 69.290667 17.6128 105.7792 17.6128A324.266667 324.266667 0 1 0 204.8 494.933333c0 46.114133 9.6256 90.794667 27.989333 131.959467a34.133333 34.133333 0 1 1-62.3616 27.818667A391.236267 391.236267 0 0 1 136.533333 494.933333C136.533333 278.152533 312.285867 102.4 529.066667 102.4z" fill="#2B2B36" /><path d="M852.1728 682.666667c-0.648533 0.887467-0.648533-44.066133 0-134.929067 2.56-23.586133 2.56-58.2656 0-104.004267a119.466667 119.466667 0 0 1 0 238.933334z" fill="#2B2B36" /><path d="M375.466667 750.933333m85.333333 0l68.266667 0q85.333333 0 85.333333 85.333334l0 0q0 85.333333-85.333333 85.333333l-68.266667 0q-85.333333 0-85.333333-85.333333l0 0q0-85.333333 85.333333-85.333334Z" fill="#2B2B36" /><path d="M187.733333 682.666667c43.997867 0 43.997867-44.987733 0-134.929067-2.525867-23.586133-2.525867-58.2656 0-104.004267a119.466667 119.466667 0 0 0 0 238.933334z" fill="#2B2B36" /><path d="M306.619733 550.7072a34.133333 34.133333 0 0 1 48.264534 1.501867 238.148267 238.148267 0 0 0 174.1824 75.434666c63.488 0 122.9824-24.849067 167.389866-68.471466a34.133333 34.133333 0 0 1 47.854934 48.708266 306.244267 306.244267 0 0 1-215.2448 87.995734 306.3808 306.3808 0 0 1-223.9488-96.938667 34.133333 34.133333 0 0 1 1.501866-48.2304z" fill="#2B2B36" /></svg>
                    </div>
                  </div>
                )}

                <div className={`flex-1 ${message.type === 'USER' ? 'flex justify-end' : ''}`}>
                  <div className={`${isMaximized ? 'max-w-[330px]': 'max-w-[280px]'} transition-all duration-300`}>
                    <div
                      className={`
                        bg-[#5A5A5A] p-5
                        ${message.text.length !== 1 ? 'rounded-[10px]' : 'rounded-full w-[43px] h-[43px] flex items-center justify-center'}
                        ${message.type === 'USER' ? 'bg-[#D0AF6F] text-[#202020]' : 'text-white/80'}
                      `}
                    >
                      <p className="font-['Inter'] font-medium text-[15px] leading-[1.5] tracking-[-2.2%] whitespace-pre-line">
                        {message.text}
                      </p>
                      {message.attachment && (
                        <div className="message-attachment-wrapper">
                          {(() => {
                            const safeUrl = sanitizeUrl(message.attachment.url);
                            return (
                              <>
                                {message.attachment.type?.startsWith("image/") ? (
                                  <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                                    <img src={safeUrl} alt="Lampiran" className="w-full h-40 rounded-2xl object-cover cursor-pointer" />
                                  </a>
                                ) : message.attachment.type?.startsWith("video/") ? (
                                  <video src={safeUrl} controls className="w-full h-40 rounded-2xl" />
                                ) : (
                                  <a href={safeUrl} target="_blank" rel="noopener noreferrer" className="file-in-message">
                                    <span>📄</span>
                                    <span>File Lampiran</span>
                                  </a>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                    {message.type === 'BOT' && message.options && (
                      <div className="flex flex-row mt-3 gap-2">
                        {message.options.map((option, index) => (
                          <button
                            key={index}
                            disabled={message.isOptionsDisabled || (currentFlow === 'FORM_FILLING')}
                            onClick={currentFlow === 'LINE_SERVICE' && index === 0 ? () => window.open(LINE.URL, '_blank') : () => handleOptionClick(message.id, index)}
                            className={`option-button block w-full text-center p-2 rounded-lg text-sm font-medium transition-all duration-200 ${option.isSelected
                              ? 'bg-[#E6CD96] text-[#202020]'
                              : 'bg-[rgba(90,90,90,0.25)] text-[#D0AF6F] hover:bg-[#E6CD96] hover:text-[#202020]'
                              } disabled:opacity-50 disabled:cursor-not-allowed`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="relative flex-shrink-0 bg-[#1b1b1b] mt-auto">
          <span className={`${connectionStatus === 'connected' || connectionStatus === 'connecting' || connectionStatus === 'disconnected' ? 'h-8 -top-8' : 'h-5 -top-5'} absolute flex items-center justify-between px-3 py-1 bg-[#1b1b1b] rounded-t-2xl border-t border-[rgba(255,255,255,0.1)] left-0 right-0`}>
            {
              connectionStatus !== 'idle' &&
              <>
                  <span className='text-white text-xs'>
                      {connectionStatus === 'connected' ? '🟢 Terhubung' : 
                       connectionStatus === 'connecting' ? '🟡 Menghubungkan...' : 
                       connectionStatus === 'disconnected' ? '🔴 Sambungan Terputus...' : ''}
                  </span>
                  {connectionStatus === 'connected' &&
                      <span className='text-gold-1 text-xs'>ketik /exit untuk mengakhiri </span>
                  }
                  {connectionStatus === 'connecting' &&
                      <button 
                          onClick={handleCancelConnection} 
                          className="text-red-500 cursor-pointer text-xs font-semibold hover:underline"
                      >
                          Batalkan
                      </button>
                  }
              </>
            }
          </span>
          {attachmentFile && (
            <div className="attachment-preview-container">
              {attachmentFile.type.startsWith('image/') ? (
                <img src={sanitizeUrl(URL.createObjectURL(attachmentFile))} alt="Pratinjau" className="preview-image" />
              ) : attachmentFile.type.startsWith('video/') ? (
                <div className="file-icon-preview">🎬</div>
              ) : (
                <div className="file-icon-preview">📄</div>
              )}
              <div className="flex flex-col w-full">
                <span className="text-white truncate max-w-[200px] whitespace-nowrap overflow-hidden" title={attachmentFile.name}>{attachmentFile.name}</span>
                <span className='text-gold-2 text-xs'>{attachmentFile.type}</span>
              </div>
              <button onClick={removeAttachment} className="remove-attachment-btn">&times;</button>
            </div>
          )}
          <div className="flex gap-3 items-end">
            {(currentLayanan === 'Isu' && 
              ( (currentFlow === 'FORM_FILLING' && currentFormStep === 3) 
                || currentFlow === 'LIVE_CHAT' 
                || (currentFlow === 'FORM_EDITING_FIELD' && editingField === 'content')
              )) && (
              <button
                onClick={handleFileSelect}
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  background: '#5A5A5A',
                  boxShadow: '0px 0px 13.58px 0px rgba(0, 0, 0, 0.25)'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.2375 5.555L8.48875 12.3038C7.68625 13.1063 6.385 13.1063 5.5825 12.3038C4.77875 11.4988 4.78 10.195 5.585 9.39375L10.8138 4.19L12.135 2.86875C13.7338 1.27 16.325 1.27 17.9238 2.86875C19.5225 4.4675 19.5225 7.05875 17.9238 8.6575L16.6263 9.955L11.725 14.8563C9.18 17.4838 5.34125 17.855 2.64625 15.33C0.00125 12.8388 0.44625 8.9375 3.1275 6.2563L8.0175 1.3875" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}

            <input
              name='attachment'
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept="image/*,video/*,.pdf,.doc,.docx,.txt"
            />

            <div
              className={`flex-1 items-center justify-center bg-[#5A5A5A] rounded-[30px] px-5 py-3 min-h-[48px] max-h-[120px] input-field-transition ${inputMessage.trim() ? 'mr-3' : 'mr-0'
                }`}
              style={{
                boxShadow: '0px 0px 16px 0px rgba(0, 0, 0, 0.25)'
              }}
            >
              <textarea
                name='message'
                ref={textareaRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ketik pesanmu di sini..."
                className="w-full no-scrollbar resize-none overflow-y-scroll bg-transparent text-[#CACACA] font-inter font-medium text-sm leading-[1.5] tracking-[-2.2%] outline-none placeholder-[#CACACA]"
                rows={1}
              />
            </div>

            {(inputMessage.trim() || attachmentFile) && (
              <button
                onClick={handleSendMessage}
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg cursor-pointer send-button-enter"
                style={{
                  backgroundColor: '#DBBA7B',
                  boxShadow: '0px 0px 15px 0px rgba(219, 186, 123, 0.4)'
                }}
              >
                <img
                  src={majestIconsSend}
                  alt="Send message"
                  className="w-5 h-5"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};