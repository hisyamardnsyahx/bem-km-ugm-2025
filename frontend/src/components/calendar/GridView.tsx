import React from "react"
import type { AgendaItem } from "../../types/dto/AgendaItem"
import { startOfMonth, startOfWeek, addDays, startOfDay, endOfDay, isSameDay } from "../../utils/calendar"
import { ID, ID_WEEKDAY, ID_WEEKDAY_SHORT, ID_FULL } from "./constants"


/* ------------------------------ Month Grid ------------------------------ */

export const MonthGrid = ({
    cursor,
    selected,
    onSelectDate,
    openEventDetail,
    items,
    onMobileDayClick,
}: {
    cursor: Date
    selected: Date
    onSelectDate: (d: Date) => void
    openEventDetail: (event: AgendaItem) => void
    items: AgendaItem[]
    onMobileDayClick?: (date: Date, events: AgendaItem[]) => void
}) => {
    const firstOfMonth = startOfMonth(cursor)
    const firstVisible = startOfWeek(firstOfMonth)
    const days: Date[] = Array.from({ length: 35 }, (_, i) => addDays(firstVisible, i))

    // Map event coverage per-day
    const dayToEvents = React.useMemo(() => {
        const map = new Map<string, AgendaItem[]>()
        items.forEach((ev) => {
            const s = startOfDay(new Date(ev.startDate))
            const e = endOfDay(new Date(ev.endDate || ev.startDate))
            for (let d = new Date(s); d <= e; d = addDays(d, 1)) {
                const key = startOfDay(d).toISOString()
                const list = map.get(key) || []
                list.push(ev)
                map.set(key, list)
            }
        })
        return map
    }, [items])

    const handleDayClick = (d: Date, events: AgendaItem[]) => {
        onSelectDate(d)

        if (onMobileDayClick && window.innerWidth < 1024) {
            onMobileDayClick(d, events)
        }
    }

    return (
        <div className="rounded-[16px] border-[#c8a96b] border-2 overflow-hidden">
            <div className="grid grid-cols-7 bg-[#222] text-[#d8c59a]/70">
                {Array.from({ length: 7 }).map((_, i) => {
                    const d = addDays(startOfWeek(new Date()), i)
                    return (
                        <div key={i} className={`px-2 py-2 border-[#c8a96b] border-b-2 text-center text-sm md:text-base font-semibold font-poppins text-gold-2
              ${i !== 6 ? "border-r-2" : ""}
              `}>
                            {ID_WEEKDAY_SHORT.format(d)}
                        </div>
                    )
                })}
            </div>
            <div className="grid grid-cols-7">
                {days.map((d, idx) => {
                    const inMonth = d.getMonth() === cursor.getMonth()
                    const isToday = isSameDay(d, new Date())
                    const isSelected = isSameDay(d, selected)
                    const key = startOfDay(d).toISOString()
                    const evs = dayToEvents.get(key) || []
                    const visibleCount = 2
                    const extra = Math.max(0, evs.length - visibleCount)
                    return (
                        <button
                            key={idx}
                            className={`relative cursor-pointer h-28 md:h-36 border-b-2 border-r-2 border-[#c8a96b]/40 text-left ${(idx + 1) % 7 === 0 ? "border-r-0" : ""
                                } ${!inMonth ? "bg-[#1f1a11]/40 text-[#d8c59a]/30" : isToday ? " bg-[#c8a96b]" : Math.floor(idx / 7) % 2 === 0
                                    ? "bg-[#d7b871]/45"
                                    : "bg-[#e4cb91]/20"}
                                }`}
                            onClick={() => handleDayClick(d, evs)}
                            aria-label={ID_FULL.format(d)}
                        >
                            <div className={`flex flex-col h-full w-full items-center gap-2 p-2 ${isSelected ? "border-4 border-[#c8a96b]" : ""}`}>
                                <div className="flex justify-between w-full">
                                    <span className={`text-base text-start w-full md:text-lg font-extrabold ${isToday ? "text-black-1" : ""}`}>
                                        {ID.format(d)}
                                    </span>
                                </div>

                                <div className="mt-2 space-y-1 hidden lg:block">
                                    {evs.slice(0, visibleCount).map((ev) => {
                                        const isStart = isSameDay(new Date(ev.startDate), d)
                                        // const isEnd = isSameDay(new Date(ev.endDate || ev.startDate), d)
                                        return (
                                            <span
                                                key={ev.id}
                                                className={`inline-flex max-w-full items-center rounded-lg bg-black/70 px-2 py-1 text-xs text-[#e8d2a4] font-semibold 
                                                    ${isStart ? "border-t-2 border-gold-1" : ""}`}
                                                title={ev.summary}
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    openEventDetail(ev)
                                                }}
                                            >
                                                <span className="text-ellipsis line-clamp-1">{ev.summary || "Agenda"}</span>
                                            </span>
                                        )}
                                    )}
                                    {extra > 0 ? (
                                        <span className="inline-flex items-center rounded-lg bg-black/40 px-2 py-1 text-[10px] text-[#e8d2a4]/80">
                                            +{extra} lagi
                                        </span>
                                    ) : null}
                                </div>

                                {evs.length > 0 && (
                                    <div className="lg:hidden absolute bottom-2 right-2">
                                        <div className="w-6 h-6 bg-[#b8914a] text-black rounded-full flex items-center justify-center text-xs font-bold">
                                            {evs.length}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

/* ------------------------------ Week Grid ------------------------------ */

export const WeekGrid = ({
    cursor,
    selected,
    onSelectDate,
    openEventDetail,
    items,
}: {
    cursor: Date
    selected: Date
    onSelectDate: (d: Date) => void
    openEventDetail: (event: AgendaItem) => void
    items: AgendaItem[]
}) => {
    const start = startOfWeek(cursor)
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
    const hours = Array.from({ length: 24 }, (_, i) => i)
    const rowH = 48 // px per jam

    type Positioned = {
        id: string
        dayIndex: number
        top: number
        height: number
        summary: string
        original: AgendaItem
        width: string
        left: string
    }

    const positioned: Positioned[] = React.useMemo(() => {
        const allPositionedEvents: Positioned[] = []

        days.forEach((day, dayIndex) => {
            const dayStart = startOfDay(day)
            const dayEnd = endOfDay(day)

            // Urutan agenda hanya untuk hari ini
            const eventsInfo = items
                .map(ev => {
                    const s = new Date(ev.startDate)
                    const e = new Date(ev.endDate || ev.startDate)

                    // Cek apakah agenda tumpang tindih dengan hari ini
                    if (s >= dayEnd || e <= dayStart) return null

                    const overlapStart = new Date(Math.max(dayStart.getTime(), s.getTime()))
                    const overlapEnd = new Date(Math.min(dayEnd.getTime(), e.getTime()))
                    
                    const startMinutes = overlapStart.getHours() * 60 + overlapStart.getMinutes()
                    const endMinutes = overlapEnd.getHours() * 60 + overlapEnd.getMinutes()
                    
                    const top = (startMinutes / 60) * rowH
                    const height = Math.max(22, ((endMinutes - startMinutes) / 60) * rowH)

                    return { event: ev, top, height, startMinutes, endMinutes, columnIndex: -1 }
                })
                .filter((info): info is NonNullable<typeof info> => info !== null)
                .sort((a, b) => a.startMinutes - b.startMinutes || (b.endMinutes - b.startMinutes) - (a.endMinutes - a.startMinutes));
            
            if (eventsInfo.length === 0) return;

            // Alokasikan agenda ke dalam kolom visual untuk menghindari tumpukan
            let columns: { endMinutes: number }[][] = []
            eventsInfo.forEach(info => {
                let placed = false
                for (let i = 0; i < columns.length; i++) {
                    const lastEventInColumn = columns[i][columns[i].length - 1]
                    if (lastEventInColumn.endMinutes <= info.startMinutes) {
                        columns[i].push({ endMinutes: info.endMinutes })
                        info.columnIndex = i
                        placed = true
                        break
                    }
                }
                if (!placed) {
                    info.columnIndex = columns.length
                    columns.push([{ endMinutes: info.endMinutes }])
                }
            })
            
            const maxColumns = columns.length;

            // Properti CSS akhir berdasarkan alokasi kolom
            eventsInfo.forEach(info => {
                const width = 100 / maxColumns;
                const left = info.columnIndex * width;
                allPositionedEvents.push({
                    id: `${info.event.id}-${dayIndex}`,
                    dayIndex,
                    top: info.top,
                    height: info.height,
                    summary: info.event.summary || "Agenda",
                    original: info.event,
                    width: `${width}%`,
                    left: `${left}%`,
                })
            })
        })

        return allPositionedEvents
    }, [items, days])

    return (
        <div className="rounded-[16px] border-[#c8a96b] border-2 overflow-hidden">
            {/* Header weekdays */}
            <div className="grid grid-cols-[80px_repeat(7,1fr)] bg-[#222] text-[#d8c59a]/80">
                <div className="border-b-2 border-[#c8a96b]" />
                {days.map((d, i) => {
                    const isSel = isSameDay(d, selected)
                    return (
                        <button
                            key={i}
                            onClick={() => onSelectDate(d)}
                            className={`px-2 cursor-pointer py-2 text-left text-sm md:text-base border-b-2 font-semibold border-l-2 border-[#c8a96b]
                                        ${isSel ? "bg-[#2b2b2b]" : ""}`}
                        >
                            <div className={`flex flex-col items-center font-poppins justify-center`}>
                                <span className="opacity-80">{ID_WEEKDAY_SHORT.format(d)}</span>
                                <div className="flex flex-row items-baseline gap-1">
                                    <span className="text-lg font-extrabold">{ID.format(d)}</span>
                                    <span className="text-xs opacity-80">/</span>
                                    <span className="text-xs opacity-80">{d.getMonth() + 1}</span>
                                </div>
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="h-[640px] overflow-y-auto">
                <div className="relative grid grid-cols-[80px_repeat(7,1fr)]" style={{ height: rowH * 24 }}>
                    {/* time labels */}
                    <div className="relative">
                        {hours.map((h) => (
                            <div
                                key={h}
                                className="absolute left-0 right-0 border-b-2 border-[#c8a96b]/30"
                                style={{ top: h * rowH, height: rowH }}
                            >
                                <div className={`sticky left-0 w-full h-full text-[#f5e6c3] font-extrabold flex items-start justify-end pr-2 pt-1 text-xs md:text-sm
                                                    ${h % 2 === 0 ? "bg-[#DBBA7B]/20" : "bg-[#DBBA7B]/10"}`}
                                >
                                    {String(h).padStart(2, "0")}:00
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* day columns */}
                    {days.map((d, di) => {
                        const isSel = isSameDay(d, selected)
                        return (
                            <div key={di} className={`relative border-l border-[#c8a96b]/40 ${di === 0 ? "border-b-2" : ""}`}>
                                {/* hour lines */}
                                {hours.map((h) => (
                                    <div
                                        key={h}
                                        className={`absolute left-0 right-0 border-b border-[#c8a96b]/25 
                                                    ${h % 6 === 0 ? "border-b-[#c8a96b]/40" : ""}
                                                    ${h % 2 === 0 ? "bg-[#DBBA7B]/20" : "bg-[#DBBA7B]/10"}`}
                                        style={{ top: h * rowH, height: rowH }}
                                    />
                                ))}
                                {/* selection background */}
                                {isSel ? (
                                    <div className="absolute inset-0 bg-[#d7b871]/30 pointer-events-none" />
                                ) : (
                                    <div className="absolute inset-0 bg-[#d7b871]/20 pointer-events-none" />
                                )}
                                {/* events */}
                                {positioned
                                    .filter((p) => p.dayIndex === di)
                                    .map((p) => (
                                        <button
                                            key={p.id}
                                            className="absolute cursor-pointer pr-1 rounded-md bg-black/80 text-[#ead9b0] border border-[#c8a96b]/70 text-xs md:text-sm font-semibold px-2 py-1 overflow-hidden hover:bg-black/70"
                                            style={{
                                                top: p.top,
                                                height: p.height,
                                                width: p.width,
                                                left: p.left,
                                            }}
                                            title={p.summary}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                openEventDetail(p.original)
                                            }}
                                        >
                                            <span className="line-clamp-2 text-left">{p.summary}</span>
                                        </button>
                                    ))}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

/* ------------------------------ Day Grid ------------------------------ */

export const DayGrid = ({
    cursor,
    onSelectDate,
    openEventDetail,
    items,
}: {
    cursor: Date
    onSelectDate: (d: Date) => void
    openEventDetail: (event: AgendaItem) => void
    items: AgendaItem[]
}) => {
    const day = startOfDay(cursor)
    const hours = Array.from({ length: 24 }, (_, i) => i)
    const rowH = 48 // px per hour

    type Positioned = {
        id: string
        top: number
        height: number
        summary: string
        original: AgendaItem
        width: string
        left: string
    }

    const positioned: Positioned[] = React.useMemo(() => {
        const dayStart = startOfDay(day)
        const dayEnd = endOfDay(day)
        
        // Urutan agenda hanya untuk hari ini
        const eventsInfo = items
            .map(ev => {
                const s = new Date(ev.startDate)
                const e = new Date(ev.endDate || ev.startDate)
                
                if (s >= dayEnd || e <= dayStart) return null
                
                const overlapStart = new Date(Math.max(dayStart.getTime(), s.getTime()))
                const overlapEnd = new Date(Math.min(dayEnd.getTime(), e.getTime()))

                const startMinutes = overlapStart.getHours() * 60 + overlapStart.getMinutes()
                const endMinutes = overlapEnd.getHours() * 60 + overlapEnd.getMinutes()
                const top = (startMinutes / 60) * rowH
                const height = Math.max(22, ((endMinutes - startMinutes) / 60) * rowH)
                
                return { event: ev, top, height, startMinutes, endMinutes, columnIndex: -1 }
            })
            .filter((info): info is NonNullable<typeof info> => info !== null)
            .sort((a, b) => a.startMinutes - b.startMinutes || (b.endMinutes - b.startMinutes) - (a.endMinutes - a.startMinutes));

        if (eventsInfo.length === 0) return [];

        // Alokasikan agenda ke dalam kolom visual
        let columns: { endMinutes: number }[][] = []
        eventsInfo.forEach(info => {
            let placed = false
            for (let i = 0; i < columns.length; i++) {
                const lastEventInColumn = columns[i][columns[i].length - 1]
                if (lastEventInColumn.endMinutes <= info.startMinutes) {
                    columns[i].push({ endMinutes: info.endMinutes })
                    info.columnIndex = i
                    placed = true
                    break
                }
            }
            if (!placed) {
                info.columnIndex = columns.length
                columns.push([{ endMinutes: info.endMinutes }])
            }
        })

        const maxColumns = columns.length;

        // Properti CSS akhir
        return eventsInfo.map(info => {
            const width = 100 / maxColumns;
            const left = info.columnIndex * width;
            return {
                id: `${info.event.id}-day`,
                top: info.top,
                height: info.height,
                summary: info.event.summary || "Agenda",
                original: info.event,
                width: `calc(${width}% - 1rem)`,
                left: `${left}%`,
            }
        })
    }, [items, day])

    return (
        <div className="rounded-[16px] border-2 border-[#c8a96b] overflow-hidden">
            <div className="grid grid-cols-[80px_1fr] bg-[#222] text-[#d8c59a]/80">
                <div className="bg-[#2b2b2b] border-b-2 border-[#c8a96b]" />
                <button
                    onClick={() => onSelectDate(day)}
                    className="px-4 cursor-pointer py-3 border-b-2 border-l-2 border-[#c8a96b] text-left text-sm md:text-base font-semibold bg-[#2b2b2b]"
                >
                    <div className="flex justify-center font-bold font-poppins items-baseline gap-3">
                        <span className="opacity-80">{ID_WEEKDAY.format(day)}</span>
                    </div>
                </button>
            </div>

            <div className="h-[640px] overflow-y-auto">
                <div className="relative grid grid-cols-[80px_1fr]" style={{ height: rowH * 24 }}>
                    {/* time labels */}
                    <div className="relative">
                        {hours.map((h) => (
                            <div
                                key={h}
                                className="absolute left-0 right-0 border-b border-[#c8a96b]/30 border-l-2"
                                style={{ top: h * rowH, height: rowH }}
                            >
                                <div className={`sticky left-0 w-full h-full text-[#f5e6c3] font-extrabold flex items-start justify-end pr-2 pt-1 text-xs md:text-sm
                  ${h % 2 === 0 ? "bg-[#c8a96b]/20" : "bg-[#c8a96b]/10"}`}
                                >
                                    {String(h).padStart(2, "0")}:00
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Single day column */}
                    <div className="relative">
                        {/* hour lines */}
                        {hours.map((h) => (
                            <div
                                key={h}
                                className={`absolute left-0 right-0 border-b border-[#c8a96b]/25 
                ${h % 2 === 0 ? "bg-[#c8a96b]/20" : "bg-[#c8a96b]/10"}`}
                                style={{ top: h * rowH, height: rowH }}
                            />
                        ))}

                        {/* background */}
                        <div className="absolute inset-0 bg-[#d7b871]/25 pointer-events-none" />

                        {/* events */}
                        {positioned.map((p) => (
                            <button
                                key={p.id}
                                className="absolute cursor-pointer pr-1 rounded-md bg-black/80 text-[#ead9b0] border border-[#c8a96b]/70 text-sm md:text-base font-semibold px-3 py-2 overflow-hidden hover:bg-black/70 transition"
                                style={{
                                    margin: "0rem 0.5rem",
                                    top: p.top,
                                    height: p.height,
                                    width: p.width,
                                    left: p.left,
                                }}
                                title={`${p.summary}\n${new Date(p.original.startDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} - ${new Date(p.original.endDate || p.original.startDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    openEventDetail(p.original)
                                }}
                            >
                                <div className="text-left">
                                    <div className="line-clamp-1 font-bold">{p.summary}</div>
                                    <div className="text-xs opacity-80">
                                        {new Date(p.original.startDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}