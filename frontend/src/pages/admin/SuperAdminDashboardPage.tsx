import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useAuth } from "../../contexts/AuthContext";
import { useApi } from "../../api/useApi";
import { useEffect, useState, useRef } from "react";
import CalendarSyncButton from "../../components/admin/CalendarSyncButton";
import type { CalendarList } from "../../types/dto/AgendaItem";
import type { IssueTypes, TelegramChatsResponse } from "../../types/dto/Report";
import TimePickerModal from "../../components/admin/action/TimePickerModal";
import toast from "react-hot-toast";

const SuperAdminDashboardPage = () => {
  const { user } = useAuth();
  const { updateAgenda, getAgendaCalendar, updateTelegramCode, getTelegramChat, getWorkHours, setWorkHours, getReportTypes, getSettings, updateSettings } = useApi();

  const [, setError] = useState<string | undefined>();
  const [syncLoading, setSyncLoading] = useState(false);
  const [calendarList, setCalendarList] = useState<CalendarList[]>([]);
  const [telegramBotToken, setTelegramBotToken] = useState("");
  const [reportResponseWait, setReportResponseWait] = useState("15");
  const [initialReportResponseWait, setInitialReportResponseWait] = useState("15");
  const [isUpdatingSettings, setIsUpdatingSettings] = useState(false);
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);
  const [lineId, setLineId] = useState("");
  const [isUpdatingLine, setIsUpdatingLine] = useState(false);
  const [calendarAccessToken, setCalendarAccessToken] = useState<string>("");
  const [calendarId, setCalendarId] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("00:00");
  const [endDate, setEndDate] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("23:59");

  const [telegramChats, setTelegramChats] = useState<TelegramChatsResponse[]>([]);
  const [selectedTelegramChatId, setSelectedTelegramChatId] = useState<string>("");
  const [issueTypes, setIssueTypes] = useState<IssueTypes[]>([]);
  const [selectedIssueType, setSelectedIssueType] = useState<string>("");
  const [isUpdatingTelegram, setIsUpdatingTelegram] = useState(false);

  const [workStartTime, setWorkStartTime] = useState<string>("00:00");
  const [workEndTime, setWorkEndTime] = useState<string>("00:00");
  const [isUpdatingWorkHours, setIsUpdatingWorkHours] = useState(false);

  const [startTimePickerOpen, setStartTimePickerOpen] = useState(false);
  const [endTimePickerOpen, setEndTimePickerOpen] = useState(false);

  const [isTokenVisible, setIsTokenVisible] = useState(false);
  const [isEditingToken, setIsEditingToken] = useState(false);
  const [isSavingToken, setIsSavingToken] = useState(false);
  const tokenInputRef = useRef<HTMLInputElement | null>(null);

  const handleGoogleLoginSuccess = async (access_token: string) => {
    try {
      setSyncLoading(true);
      setCalendarAccessToken(access_token);
      const { data } = await getAgendaCalendar(access_token);
      setCalendarList(data);
      setCalendarModalOpen(true);
    } catch (e: any) {
      setError(e?.message || "Gagal mengambil daftar kalender");
    } finally {
      setSyncLoading(false);
    }
  };

  const handleGoogleLoginError = (errorMessage: string) => {
    setError(errorMessage);
  };

  useEffect(() => {
    (async () => {
      try {
        const [workHoursResponse, settingsResponse] = await Promise.all([
          getWorkHours(),
          getSettings()
        ]);
        setWorkStartTime(workHoursResponse.data.start);
        setWorkEndTime(workHoursResponse.data.end);

        const settings = settingsResponse.data || [];
        const botToken = settings.find((s: any) => s.key === 'telegram_bot_token')?.value || '';
        const responseWait = settings.find((s: any) => s.key === 'report_response_wait')?.value || '15';
        const lineIdSetting = settings.find((s: any) => s.key === 'line_id')?.value || '';
        
        setTelegramBotToken(botToken);
        setReportResponseWait(responseWait);
        setInitialReportResponseWait(responseWait);
        setLineId(lineIdSetting);
      } catch (e) {
        console.error('Error fetching settings:', e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getTelegramChat();
        const normalized = Array.isArray(data) ? data : (data ? [data] : []);
        setTelegramChats(normalized);
        if (normalized.length > 0) setSelectedTelegramChatId(normalized[0].chatId);
      } catch (e) {
        console.error("Failed to fetch telegram chats:", e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getReportTypes();
        const normalized = Array.isArray(data) ? data : (data ? [data] : []);
        setIssueTypes(normalized);
        if (normalized.length > 0) setSelectedIssueType(normalized[0].code);
      } catch (e) {
        console.error("Failed to fetch report types:", e);
      }
    })();
  }, []);

  const applyCalendarSync = async () => {
    if (!calendarAccessToken || !calendarId || !startDate || !endDate) {
      setError("Lengkapi tanggal awal, tanggal akhir, dan pilih kalender");
      return;
    }
    try {
      setSyncLoading(true);
      const startIso = `${startDate}T${startTime}:00Z`;
      const endIso = `${endDate}T${endTime}:00Z`;
      await updateAgenda({
        access_token: calendarAccessToken,
        start_date: startIso,
        end_date: endIso,
        calendarId,
      });
      setCalendarModalOpen(false);
      toast.success("Sinkronisasi agenda berhasil ✅");
    } catch (e: any) {
      setError(e?.message || "Gagal sinkronisasi agenda");
      toast.error(e?.message || "Gagal sinkronisasi agenda ❌");
    } finally {
      setSyncLoading(false);
    }
  };

  const handleUpdateTelegramCode = async () => {
    if (!selectedIssueType || !selectedTelegramChatId) return;
    try {
      setIsUpdatingTelegram(true);
      await updateTelegramCode(selectedIssueType, selectedTelegramChatId);
      setSelectedIssueType("");
      toast.success("Telegram type berhasil diperbarui ✅");
    } catch (e: any) {
      setError(e?.message || "Gagal update telegram type");
      toast.error(e?.message || "Gagal update telegram type ❌");
    } finally {
      setIsUpdatingTelegram(false);
    }
  };

  const handleUpdateLine = async () => {
    const cleanLineId = lineId.trim();
    if (!cleanLineId) {
      toast.error('LINE ID tidak boleh kosong');
      return;
    }

    // Remove @ if it's included
    const formattedLineId = cleanLineId.startsWith('@') ? cleanLineId.slice(1) : cleanLineId;

    try {
      setIsUpdatingLine(true);
      await updateSettings({ key: 'line_id', value: formattedLineId });
      setLineId(formattedLineId);
      toast.success('LINE ID berhasil diperbarui ✅');
    } catch (e: any) {
      setError(e?.message || 'Gagal memperbarui LINE ID');
      toast.error(e?.message || 'Gagal memperbarui LINE ID ❌');
    } finally {
      setIsUpdatingLine(false);
    }
  };

  const handleUpdateWorkHours = async () => {
    try {
      setIsUpdatingWorkHours(true);
      await setWorkHours({
        start: workStartTime,
        end: workEndTime
      });

      toast.success("Jam kerja berhasil disimpan ✅");
    } catch (e: any) {
      setError(e?.message || "Gagal update jam kerja");
      toast.error(e?.message || "Gagal update jam kerja ❌");
    } finally {
      setIsUpdatingWorkHours(false);
    }
  };

  // handlers for token
  const handleToggleVisibility = () => setIsTokenVisible(s => !s);

  const handleStartEditToken = () => {
    setIsEditingToken(true);
    setIsTokenVisible(true);
    setTimeout(() => tokenInputRef.current?.focus(), 50);
  };

  const handleCancelEditToken = async () => {
    setIsEditingToken(false);
    setIsTokenVisible(false);
    try {
      const settingsResponse = await getSettings();
      const settings = settingsResponse.data || [];
      const botToken = settings.find((s: any) => s.key === 'telegram_bot_token')?.value || '';
      setTelegramBotToken(botToken);
    } catch (e) {
      // ignore
    }
  };

  const handleSaveToken = async () => {
    try {
      setIsSavingToken(true);
      await updateSettings({ key: 'telegram_bot_token', value: telegramBotToken });
      toast.success('Token bot berhasil diperbarui ✅');
      setIsEditingToken(false);
      setIsTokenVisible(false);
    } catch (e: any) {
      setError(e?.message || 'Gagal memperbarui token bot');
      toast.error(e?.message || 'Gagal memperbarui token bot ❌');
    } finally {
      setIsSavingToken(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="justify-center flex flex-col items-center">
        <div className="flex flex-col w-full md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard Super Admin</h1>
            <p className="mt-1 text-sm text-gray-600">
              Selamat datang, <span className="font-medium">{user?.fullname || user?.username || "Super Admin"}</span>
            </p>
          </div>
        </div>

        {calendarModalOpen && (
          <div className="fixed z-50 inset-0 overflow-y-auto bg-black/60 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setCalendarModalOpen(false); }}>
            <div className="relative w-full max-w-xl rounded-2xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
              <h2 className="text-lg font-semibold text-gold-1 mb-4">Sinkronisasi Kalender</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Tanggal Mulai</label>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2" />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Waktu Mulai</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2" />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Tanggal Akhir</label>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2" />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Waktu Akhir</label>
                  <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-300 mb-1">Kalender</label>
                  <select value={calendarId} onChange={(e) => setCalendarId(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2">
                    <option value="">Pilih Kalender</option>
                    {calendarList.map((c) => (
                      <option key={c.id} value={c.id}>{c.summary}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setCalendarModalOpen(false)} className="px-4 py-2 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100">Batal</button>
                <button onClick={applyCalendarSync} className="px-4 py-2 text-sm rounded-md bg-black-1 text-white hover:bg-black-2">Sinkronkan</button>
              </div>
            </div>
          </div>
        )}

        <TimePickerModal
          isOpen={startTimePickerOpen}
          onClose={() => setStartTimePickerOpen(false)}
          initialTime={workStartTime}
          onTimeChange={setWorkStartTime}
          title="Jam Mulai Kerja"
        />

        <TimePickerModal
          isOpen={endTimePickerOpen}
          onClose={() => setEndTimePickerOpen(false)}
          initialTime={workEndTime}
          onTimeChange={setWorkEndTime}
          title="Jam Selesai Kerja"
        />

        <div className="flex flex-col max-w-xl my-8 w-full gap-4">
          <CalendarSyncButton
            onLoginSuccess={handleGoogleLoginSuccess}
            onLoginError={handleGoogleLoginError}
            isLoading={syncLoading}
            width="100%"
          />

          <div className="mt-8 rounded-xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
            <h2 className="text-lg font-semibold text-gold-1 mb-4">Update Telegram Code</h2>
            <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
              <div className="md:col-span-3">
                <label className="block text-sm text-gray-300 mb-1">Tipe Isu</label>
                <select value={selectedIssueType} onChange={(e) => setSelectedIssueType(e.target.value)} className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2">
                  {issueTypes.map((c: IssueTypes) => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm text-gray-300 mb-1">Telegram Chat</label>
                <select
                  value={selectedTelegramChatId}
                  onChange={(e) => setSelectedTelegramChatId(e.target.value)}
                  className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2"
                >
                  {telegramChats.map((c) => (
                    <option key={c.chatId} value={c.chatId}>
                      {c.type === "group" ? "👥" : "👤"} {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button onClick={handleUpdateTelegramCode} disabled={isUpdatingTelegram}
                  className="px-4 py-2 cursor-pointer w-full h-full text-sm font-bold font-poppins rounded-md bg-gold-2 hover:bg-gold-1 text-black-1 disabled:opacity-60">
                  {isUpdatingTelegram ? "Memproses..." : "Update"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
            <h2 className="text-lg font-semibold text-gold-1 mb-4">Pengaturan Bot Telegram</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gold-1 mb-2">Token Bot</label>

                <div className="flex gap-2 items-center">
                  <input
                    ref={tokenInputRef}
                    type={isTokenVisible || isEditingToken ? "text" : "password"}
                    value={telegramBotToken}
                    onChange={(e) => setTelegramBotToken(e.target.value)}
                    disabled={!isEditingToken}
                    aria-label="Telegram bot token"
                    className={`flex-1 px-4 py-2 rounded-md border ${isEditingToken ? "border-[#6b5a2d] bg-[#252525] text-gray-100 focus:outline-none focus:ring-2 focus:ring-gold-2" : "border-[#3a3a3a] bg-[#2a2a2a] text-gray-100"}`}
                    placeholder="Masukkan token bot telegram"
                  />

                  <button
                    type="button"
                    onClick={handleToggleVisibility}
                    className="px-3 py-2 rounded-md border border-transparent bg-black-1 hover:bg-black-2 text-white disabled:opacity-50"
                    aria-pressed={isTokenVisible}
                    title={isTokenVisible ? "Sembunyikan token" : "Tampilkan token"}
                  >
                    {isTokenVisible ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5 0-9.27-3-11-7 1.02-2.3 2.7-4.18 4.73-5.44" />
                        <path d="M1 1l22 22" />
                        <path d="M9.88 9.88A3 3 0 0 0 14.12 14.12" />
                        <path d="M15 12a3 3 0 0 0-3-3" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                {!isEditingToken ? (
                  <button
                    type="button"
                    onClick={handleStartEditToken}
                    className="px-3 py-2 text-sm rounded-md border border-transparent bg-gold-2 hover:bg-gold-1 text-black-1"
                  >
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleSaveToken}
                      disabled={isSavingToken}
                      className="px-3 py-2 text-sm rounded-md border border-transparent bg-gold-2 hover:bg-gold-1 text-black-1 disabled:opacity-60"
                    >
                      {isSavingToken ? "Menyimpan..." : "Update"}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEditToken}
                      disabled={isSavingToken}
                      className="px-3 py-2 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-60"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
            <h2 className="text-lg font-semibold text-gold-1 mb-4">Pengaturan Laporan</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gold-1 mb-2">Batas Waktu Respon (menit)</label>
                <input
                  type="number"
                  value={reportResponseWait}
                  onChange={(e) => setReportResponseWait(e.target.value)}
                  className="w-full px-4 py-2 bg-[#2a2a2a] text-gray-100 rounded-md border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2"
                  placeholder="Masukkan batas waktu dalam menit"
                  min={1}
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReportResponseWait(initialReportResponseWait);
                    toast.success(`Batas waktu di-reset ke ${initialReportResponseWait} menit`);
                  }}
                  disabled={reportResponseWait === initialReportResponseWait}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Reset
                </button>

                <button
                  onClick={async () => {
                    try {
                      setIsUpdatingSettings(true);
                      await updateSettings({ key: 'report_response_wait', value: reportResponseWait });
                      setInitialReportResponseWait(reportResponseWait);
                      toast.success('Batas waktu respon berhasil diperbarui ✅');
                    } catch (e: any) {
                      setError(e?.message || 'Gagal memperbarui batas waktu respon');
                      toast.error(e?.message || 'Gagal memperbarui batas waktu respon ❌');
                    } finally {
                      setIsUpdatingSettings(false);
                    }
                  }}
                  disabled={isUpdatingSettings}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-black-1 bg-gold-2 hover:bg-gold-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUpdatingSettings ? 'Menyimpan...' : 'Update'}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
            <h2 className="text-lg font-semibold text-gold-1 mb-4">Jam Kerja</h2>
            <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
              <div className="md:col-span-3">
                <label className="block text-sm text-gray-300 mb-1">Mulai</label>
                <button
                  onClick={() => setStartTimePickerOpen(true)}
                  className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2 text-left hover:bg-[#3a3a3a] transition-colors"
                >
                  {workStartTime || "00:00"}
                </button>
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm text-gray-300 mb-1">Selesai</label>
                <button
                  onClick={() => setEndTimePickerOpen(true)}
                  className="w-full bg-[#2a2a2a] text-gray-100 rounded-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2 text-left hover:bg-[#3a3a3a] transition-colors"
                >
                  {workEndTime || "00:00"}
                </button>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button
                  onClick={handleUpdateWorkHours}
                  disabled={isUpdatingWorkHours}
                  className="px-4 py-2 cursor-pointer w-full text-sm rounded-md font-bold font-poppins bg-gold-2 hover:bg-gold-1 text-black-1 disabled:opacity-60"
                >
                  {isUpdatingWorkHours ? "Menyimpan..." : "Update"}
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 rounded-xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
            <h2 className="text-lg font-semibold text-gold-1 mb-4">Pengaturan LINE</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="lineId" className="block text-sm text-gray-300 mb-1">
                  ID LINE
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-[#3a3a3a] bg-[#2a2a2a] text-gray-400">
                    @
                  </span>
                  <input
                    type="text"
                    id="lineId"
                    value={lineId}
                    onChange={(e) => setLineId(e.target.value.replace('@', ''))}
                    className="flex-1 bg-[#2a2a2a] text-gray-100 rounded-r-md px-3 py-2 border border-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-gold-2"
                    placeholder="919omdlg"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleUpdateLine}
                  disabled={isUpdatingLine}
                  className="px-4 py-2 cursor-pointer text-sm rounded-md font-bold font-poppins bg-gold-2 hover:bg-gold-1 text-black-1 disabled:opacity-60"
                >
                  {isUpdatingLine ? "Menyimpan..." : "Update"}
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default SuperAdminDashboardPage;