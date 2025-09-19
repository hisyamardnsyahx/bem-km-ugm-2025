import React from "react"
import type { AgendaItem } from "../../types/dto/AgendaItem"
import { ID, ID_FULL, ID_MONTH_YEAR, ID_WEEKDAY, ID_WEEKDAY_SHORT } from "./constants"
import { ArrowRight, ChevronLeft, ChevronRight, NotFoundIcon } from "./icons"
import { addDays, addMonths, startOfDay, startOfMonth, startOfWeek } from "../../utils/calendar"
import { useCalendar } from "../../contexts/CalendarContext"


/* --------------------------- Event Detail Dialog -------------------------- */

const EventDetailDialog = ({
    event,
    onClose,
}: {
    event: AgendaItem
    onClose: () => void
}) => {
    const startDate = new Date(event.startDate)
    const endDate = new Date(event.endDate || event.startDate)
    const isSameDay = startDate.toDateString() === endDate.toDateString()

    React.useEffect(() => {
        const onEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onEsc)
        return () => window.removeEventListener("keydown", onEsc)
    }, [onClose])

    const formatDateTime = (date: Date) => {
        return new Intl.DateTimeFormat("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(date)
    }

    const formatTime = (date: Date) => {
        return new Intl.DateTimeFormat("id-ID", {
            hour: "2-digit",
            minute: "2-digit"
        }).format(date)
    }

    const [copied, setCopied] = React.useState(false)

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <div className="absolute inset-0 bg-black/70" onClick={onClose} />
            <div className="relative w-full max-w-lg rounded-2xl border border-[#c8a96b] bg-gradient-to-r from-[#b8914a] to-[#d7b871] p-0 overflow-hidden">
                {/* Header */}
                <div className="p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h2 className="text-xl md:text-2xl font-poppins font-bold text-black mb-1 pr-4">
                                {event.summary || "Agenda Tanpa Judul"}
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="flex cursor-pointer items-center justify-center w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 transition-colors"
                            aria-label="Tutup"
                        >
                            <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4 rounded-t-2xl bg-[#1f1f1f]">

                    {/* Description */}
                    {event.description && (
                        <div className="flex items-start gap-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#b8914a]/20 mt-1">
                                <svg className="w-4 h-4 text-[#d7b871]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-[#e8d2a4] font-semibold mb-1">Deskripsi</h3>
                                <p className="text-[#d8c59a] leading-relaxed whitespace-pre-wrap">{event.description}</p>
                            </div>
                        </div>
                    )}

                    {/* Date & Time */}
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#b8914a]/20 mt-1">
                                <svg className="w-4 h-4 text-[#d7b871]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-[#e8d2a4] font-semibold mb-2">Waktu</h3>
                                {isSameDay ? (
                                    <div className="text-[#d8c59a]">
                                        <div className="font-medium">{ID_FULL.format(startDate)}</div>
                                        <div className="text-sm opacity-80">
                                            {formatTime(startDate)} - {formatTime(endDate)}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-[#d8c59a] space-y-1">
                                        <div>
                                            <span className="text-xs opacity-70">Mulai:</span>
                                            <div className="font-medium">{formatDateTime(startDate)}</div>
                                        </div>
                                        <div>
                                            <span className="text-xs opacity-70">Selesai:</span>
                                            <div className="font-medium">{formatDateTime(endDate)}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Location */}
                        {event.location && (
                            <div className="flex items-start gap-3">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#b8914a]/20 mt-1">
                                    <svg className="w-4 h-4 text-[#d7b871]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-[#e8d2a4] font-semibold mb-1">Lokasi</h3>
                                    <p className="text-[#d8c59a]">{event.location}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-[#1f1f1f]">
                    <div className="flex justify-end gap-3">
                        <button
                            className="px-4 py-2 cursor-pointer rounded-lg border border-[#c8a96b]/60 text-[#e8d2a4] hover:bg-[#2a2a2a] transition-colors"
                            onClick={onClose}
                        >
                            Tutup
                        </button>
                        {/* Optional: Add more action buttons here */}
                        {event.location && (
                            <button
                                className="px-4 py-2 cursor-pointer rounded-lg bg-[#b8914a] text-black font-semibold hover:bg-[#a67d3e] transition-colors"
                                onClick={() => {
                                    if (navigator.clipboard) {
                                        navigator.clipboard.writeText(event.location!)
                                        setCopied(true)
                                        setTimeout(() => {
                                            setCopied(false)
                                        }, 2000)
                                    }
                                }}
                            >
                                {copied ? "Tersalin!" : "Salin Lokasi"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

/* --------------------------- Mobile Day Events Dialog -------------------------- */

const MobileDayEventsDialog = ({
    dayData,
    onClose,
    onEventClick,
}: {
    dayData: { date: Date; events: AgendaItem[] }
    onClose: () => void
    onEventClick: (event: AgendaItem) => void
}) => {
    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-0 lg:hidden"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />

            {/* Popup Content */}
            <div className="relative m-10 w-full max-h-[80vh] rounded-3xl border-2 border-[#c8a96b] bg-[#1b1b1b] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#1b1b1b] to-[#252525]">
                    <div>
                        <h2 className="text-xl md:text-2xl font-extrabold font-cromlin-bold text-gold-1">
                            {ID_FULL.format(dayData.date)}
                        </h2>
                        <p className="text-sm text-[#d8c59a]/80 mt-1">
                            {dayData.events.length} agenda pada hari {ID_WEEKDAY.format(dayData.date)}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex cursor-pointer items-center justify-center w-10 h-10 rounded-full bg-[#c8a96b]/20 hover:bg-[#c8a96b]/30 transition-colors"
                        aria-label="Tutup"
                    >
                        <svg className="w-5 h-5 text-[#e8d2a4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 max-h-[60vh] overflow-y-auto">
                    {dayData.events.length > 0 ? (
                        <div className="space-y-3">
                            {dayData.events
                                .slice()
                                .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
                                .map((event, index) => {
                                    const startTime = new Date(event.startDate)
                                    const endTime = new Date(event.endDate || event.startDate)
                                    const isSameDay = startTime.toDateString() === endTime.toDateString()

                                    return (
                                        <button
                                            key={`${event.id}-${index}`}
                                            className="w-full cursor-pointer flex items-start gap-3 rounded-2xl bg-[#d0b084] text-black p-4 hover:bg-[#c6a26c] transition-colors text-left"
                                            onClick={() => {
                                                onEventClick(event)
                                            }}
                                        >
                                            {/* Time indicator */}
                                            <div className="flex flex-col items-center min-w-[60px] pt-1">
                                                <div className="text-xs font-bold opacity-70">
                                                    {startTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                                {!isSameDay && (
                                                    <div className="text-[10px] opacity-60 text-center leading-tight">
                                                        s/d<br />
                                                        {endTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Event details */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-base mb-1 line-clamp-2">
                                                    {event.summary || "Tanpa judul"}
                                                </h3>

                                                {/* Duration info for multi-day events */}
                                                {!isSameDay && (
                                                    <div className="mt-2 text-xs opacity-60 bg-black/10 rounded-lg px-2 py-1 inline-block">
                                                        Berlanjut hingga {ID.format(endTime)} {new Intl.DateTimeFormat("id-ID", { month: "short" }).format(endTime)}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Arrow indicator */}
                                            <div className="flex items-center pt-1">
                                                <ArrowRight className="w-5 h-5 opacity-60" />
                                            </div>
                                        </button>
                                    )
                                })}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center">
                            <NotFoundIcon className="scale-70" />
                            <span className="font-semibold font-poppins text-[#d8c59a] mb-2">Tidak ada kegiatan</span>
                        </div>
                    )}
                </div>

                {/* Footer info */}
                {dayData.events.length > 0 && (
                    <div className="px-4 py-3 bg-[#1f1f1f]">
                        <p className="text-xs text-[#d8c59a]/60 text-center">
                            Ketuk agenda untuk melihat detail lengkap
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}


/* --------------------------- Date Picker Dialog -------------------------- */

const DatePickerDialog = ({
    initial,
    onClose,
    onConfirm,
}: {
    initial: Date
    onClose: () => void
    onConfirm: (d: Date) => void
}) => {
    const [cursor, setCursor] = React.useState<Date>(startOfDay(initial))
    const monthStart = startOfMonth(cursor)
    const firstVisible = startOfWeek(monthStart)
    const days = Array.from({ length: 42 }, (_, i) => addDays(firstVisible, i))

    React.useEffect(() => {
        const onEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onEsc)
        return () => window.removeEventListener("keydown", onEsc)
    }, [onClose])

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />
            <div className="relative w-full max-w-md rounded-2xl border border-[#c8a96b] bg-[#1f1f1f] p-4">
                <div className="flex items-center justify-between mb-3">
                    <button
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#b8914a] text-black px-2 py-1"
                        onClick={() => setCursor(addMonths(cursor, -1))}
                    >
                        <ChevronLeft />
                    </button>
                    <div className="text-lg font-extrabold text-gold-1 font-cromlin-bold">{ID_MONTH_YEAR.format(cursor)}</div>
                    <button
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#b8914a] text-black px-2 py-1"
                        onClick={() => setCursor(addMonths(cursor, 1))}
                    >
                        <ChevronRight />
                    </button>
                </div>
                <div className="rounded-md overflow-hidden border border-[#c8a96b]/50">
                    <div className="grid grid-cols-7 bg-[#222] text-[#d8c59a]/70">
                        {Array.from({ length: 7 }).map((_, i) => {
                            const d = addDays(startOfWeek(new Date()), i)
                            return (
                                <div key={i} className="px-2 py-2 text-center text-sm text-gold-2 font-poppins font-semibold">
                                    {ID_WEEKDAY_SHORT.format(d)}
                                </div>
                            )
                        })}
                    </div>
                    <div className="grid grid-cols-7">
                        {days.map((d, i) => {
                            const inMonth = d.getMonth() === cursor.getMonth()
                            return (
                                <button
                                    key={i}
                                    className={`h-12 cursor-pointer md:h-14 border-r border-b border-[#c8a96b]/30 text-sm ${(i + 1) % 7 === 0 ? "border-r-0" : ""
                                        } ${inMonth ? "bg-[#d7b871]/35 hover:bg-[#d7b871]/45" : "bg-[#1f1a11]/30 text-[#d8c59a]/40"}`}
                                    onClick={() => onConfirm(d)}
                                >
                                    <span className="font-bold">{ID.format(d)}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>
                <div className="mt-3 flex justify-end">
                    <button
                        className="rounded-lg cursor-pointer border border-[#c8a96b] px-3 py-1 text-[#e8d2a4] hover:bg-[#2a2a2a]"
                        onClick={onClose}
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    )
}


export const CalendarDialogs = () => {
  const {
    cursor, setCursor, setSelected,
    showPicker, setShowPicker,
    selectedEvent, showEventDetail, closeEventDetail,
    selectedDayEvents, showMobileDayPopup, closeMobileDayPopup,
    openEventDetail
  } = useCalendar();

  return (
    <>
      {showPicker && (
        <DatePickerDialog
          initial={cursor}
          onClose={() => setShowPicker(false)}
          onConfirm={(d) => {
            setCursor(d);
            setSelected(d);
            setShowPicker(false);
          }}
        />
      )}

      {showEventDetail && selectedEvent && (
        <EventDetailDialog event={selectedEvent} onClose={closeEventDetail} />
      )}

      {showMobileDayPopup && selectedDayEvents && (
        <MobileDayEventsDialog
          dayData={selectedDayEvents}
          onClose={closeMobileDayPopup}
          onEventClick={(event) => {
            closeMobileDayPopup();
            openEventDetail(event);
          }}
        />
      )}
    </>
  );
};