import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight, NotFoundIcon } from "./icons"
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, addDays, addMonths, addWeeks, inRange, convertUTCToLocalTimezone } from "../../utils/calendar"
import { useApi } from "../../api/useApi"
import type { AgendaItem } from "../../types/dto/AgendaItem"
import { IconButton } from "../common/IconButton"
import { ID, ID_FULL, ID_MONTH_YEAR, ID_MONTH } from "./constants"
import { MonthGrid, WeekGrid, DayGrid } from "./GridView"
import { useCalendar } from "../../contexts/CalendarContext"
import { useMatchHeight } from "../../hooks/useMatchHeight"

type Mode = "Bulan" | "Minggu" | "Hari"

const CalendarAgenda = () => {
  const api = useApi()
  const [mode, setMode] = React.useState<Mode>("Bulan")

  const [items, setItems] = React.useState<AgendaItem[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [openModeMenu, setOpenModeMenu] = React.useState(false)

  const {
    cursor, setCursor,
    selected, setSelected,
    openEventDetail,
    openMobileDayPopup,
    setShowPicker,
    showPicker
  } = useCalendar();

  const [isSelectAll, setIsSelectAll] = React.useState(true)

  const { sourceRef, targetRef } = useMatchHeight([mode, items, loading, error])

  const range = React.useMemo(() => {
    if (mode === "Bulan") {
      const start = startOfDay(startOfMonth(cursor))
      const end = endOfDay(endOfMonth(cursor))
      return { start, end }
    } else if (mode === "Minggu") {
      const start = startOfWeek(cursor)
      const end = endOfWeek(cursor)
      return { start, end }
    } else {
      const start = startOfDay(cursor)
      const end = endOfDay(cursor)
      return { start, end }
    }
  }, [mode, cursor])

  // Fetch agenda when range changes
  React.useEffect(() => {
    const controller = new AbortController();
    const fetchAgendas = async () => {
      try {
        setLoading(true);
        setError(null);

        const year = range.start.getFullYear();
        const month = String(range.start.getMonth() + 1).padStart(2, '0');
        const day = String(range.start.getDate()).padStart(2, '0');

        const startDateUTC = `${year}-${month}-${day}T00:00:00.000Z`;

        let endDateUTC = ""
        if (mode === "Hari") {
          const nextDayDate = new Date(startDateUTC);
          nextDayDate.setUTCDate(nextDayDate.getUTCDate() + 1);
          endDateUTC = nextDayDate.toISOString();
        } else {
          endDateUTC = range.end.toISOString();
        }

        const res = await api.getAgendas({
          start_date: startDateUTC,
          end_date: endDateUTC,
        });

        if (!res.data) throw new Error(`Gagal memuat: ${res.data}`);

        const rawData: AgendaItem[] = res.data;

        const convertedData = rawData.map(item => ({
          ...item,
          startDate: convertUTCToLocalTimezone(item.startDate),
          endDate: item.endDate ? convertUTCToLocalTimezone(item.endDate) : null,
        }));

        const data: AgendaItem[] = convertedData;
        setItems(data);
      } catch (e: any) {
        if (e.name !== "AbortError") setError(e.message || "Terjadi kesalahan");
      } finally {
        setLoading(false);
      }
    };

    fetchAgendas();

    return () => controller.abort();
  }, [range.start, range.end]);

  const weekLabel = React.useMemo(() => {
    const s = range.start
    const e = range.end
    const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()
    const sameYear = s.getFullYear() === e.getFullYear()
    if (sameMonth) {
      const monthYear = ID_MONTH_YEAR.format(s)
      return `${ID.format(s)} - ${ID.format(e)} ${monthYear}`
    } else if (sameYear) {
      return `${ID.format(s)} ${ID_MONTH.format(s)} - ${ID_FULL.format(e)}`
    } else {
      return `${ID_FULL.format(s)} - ${ID_FULL.format(e)}`
    }
  }, [range])

  const title = React.useMemo(() => {
    if (mode === "Bulan") return ID_MONTH_YEAR.format(cursor)
    if (mode === "Minggu") return weekLabel
    return ID_FULL.format(cursor)
  }, [mode, cursor, weekLabel])

  const groupedByDay = React.useMemo(() => {
    // kelompokkan agenda berdasarkan tanggal (harian) dalam rentang
    const map = new Map<string, AgendaItem[]>()
    items
      .slice()
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
      .forEach((ev) => {
        // Untuk event rentang panjang, tambahkan ke setiap hari yang tercakup
        const s = startOfDay(new Date(ev.startDate))
        const e = endOfDay(new Date(ev.endDate || new Date().setDate(new Date().getDate() + 1)))
        let d = new Date(s)
        while (d.getTime() <= e.getTime()) {
          if (inRange(d, range.start, range.end)) {
            const key = startOfDay(d).toISOString()
            const list = map.get(key) || []
            list.push(ev)
            map.set(key, list)
          }
          d = addDays(d, 1)
        }
      })

    // ubah ke array terurut tanggal naik
    const days: { date: Date; events: AgendaItem[] }[] = []
    for (let dt = new Date(range.start); dt <= range.end; dt = addDays(dt, 1)) {
      const key = startOfDay(dt).toISOString()
      days.push({ date: new Date(dt), events: map.get(key) || [] })
    }
    return days
  }, [items, range.start, range.end])

  const sidebarData = React.useMemo(() => {
    if (isSelectAll) {
      return groupedByDay
    }

    const key = startOfDay(selected).toISOString()
    const selectedDayData = groupedByDay.find(g => startOfDay(g.date).toISOString() === key)
    return selectedDayData ? [selectedDayData] : []
  }, [isSelectAll, selected, groupedByDay])

  const handleSelectDate = (date: Date) => {
    setSelected(date);
    setIsSelectAll(false);
  };

  return (
    <>
      <div className="flex gap-4 md:gap-6 h-full items-start">
        {/* Bagian kiri */}
        <div ref={sourceRef} className="rounded-[18px] flex flex-col flex-1 min-w-0 h-fit">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 py-3 md:py-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex overflow-hidden rounded-full border-2 border-[#7c6029]">
                <IconButton
                  label="Sebelumnya"
                  onClick={() => {
                    setCursor((d) => {
                      if (mode === "Bulan") return addMonths(d, -1)
                      if (mode === "Minggu") return addWeeks(d, -1)
                      return addDays(d, -1)
                    })
                  }}
                >
                  <ChevronLeft />
                </IconButton>
                {/* <button
                  className="inline-flex cursor-pointer items-center gap-2 border-x-2 border-[#7c6029] bg-[#b8914a] font-semibold px-3 py-2"
                  onClick={() => {
                    setCursor(new Date())
                    setSelected(new Date())
                    setIsSelectAll(false);
                  }}
                  aria-label="Ke hari ini"
                >
                  <span className="text-xs md:text-base whitespace-nowrap font-poppins font-medium">Hari Ini</span>
                </button> */}
                <IconButton
                  label="Berikutnya"
                  onClick={() => {
                    setCursor((d) => {
                      if (mode === "Bulan") return addMonths(d, 1)
                      if (mode === "Minggu") return addWeeks(d, 1)
                      return addDays(d, 1)
                    })
                  }}
                >
                  <ChevronRight />
                </IconButton>
              </div>
            </div>
            <button
              onClick={() => setShowPicker(true)}
              className="text-center cursor-pointer text-2xl md:text-4xl tracking-wide px-2 py-1 rounded-md text-gold-1 focus:outline-none focus:ring-2 focus:ring-[#c8a96b]"
              aria-haspopup="dialog"
              aria-expanded={showPicker}
              title="Pilih tanggal"
            >
              {title?.split("-").map((part, index) => (
                <span
                  key={index}
                  className="font-extrabold font-cromlin-bold"
                >
                  {part.trim()}
                  {index < title.split("-").length - 1 && <span className="font-poppins font-normal"> - </span>}
                </span>
              ))}
            </button>

            <div className="relative">
              <button
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#c8a96b] bg-[#b8914a] text-black font-semibold px-3 py-2"
                onClick={() => setOpenModeMenu((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={openModeMenu}
              >
                <span>{mode}</span>
                <ChevronDown className="text-black" />
              </button>
              {openModeMenu ? (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 min-w-[140px] overflow-hidden rounded-xl border border-[#c8a96b]/60 bg-[#222] text-[#e8d2a4] shadow-xl z-20"
                >
                  {(["Bulan", "Minggu", "Hari"] as Mode[]).map((m) => (
                    <button
                      key={m}
                      role="menuitem"
                      className={`w-full cursor-pointer text-left px-3 py-2 hover:bg-[#333] ${mode === m ? "bg-[#2a2a2a] font-semibold" : ""
                        }`}
                      onClick={() => {
                        setMode(m)
                        m === "Hari" && setIsSelectAll(true)
                        setOpenModeMenu(false)
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Grid */}
          <div className="py-3 md:py-4 flex-shrink-0">
            {mode === "Bulan" ? (
              <MonthGrid
                cursor={cursor}
                selected={selected}
                onSelectDate={handleSelectDate}
                openEventDetail={(e) => openEventDetail(e)}
                items={items}
                onMobileDayClick={openMobileDayPopup}
              />
            ) : mode === "Minggu" ? (
              <WeekGrid cursor={cursor} selected={selected} onSelectDate={handleSelectDate} openEventDetail={(e) => openEventDetail(e)} items={items} />
            ) : (
              <DayGrid cursor={cursor} onSelectDate={(d) => setSelected(d)} openEventDetail={(e) => openEventDetail(e)} items={items} />
            )}
          </div>

          {/* Footer status */}
          <div className="flex items-center justify-center p-3 md:p-4 text-sm text-[#d8c59a]/80 flex-shrink-0">
            <div className="truncate">
              {loading
                ? "Memuat agenda..."
                : error
                  ? `Gagal memuat: ${error}`
                  : `${items.length} agenda dalam rentang ini`}
            </div>
          </div>
        </div>

        {/* Panel kanan */}
        <aside ref={targetRef} className="hidden lg:flex w-[380px] flex-shrink-0 rounded-[18px] border-2 border-[#c8a96b] bg-[#1b1b1b] p-4 flex-col h-fit">
          {/* Header aside */}
          <div className={`flex items-center w-full mb-4 flex-shrink-0 ${!isSelectAll ? "justify-between" : "justify-center"}`}>
            <div className="text-center text-xl md:text-2xl font-extrabold font-cromlin-bold text-gold-1">
              {!isSelectAll
                ? ID_FULL.format(selected)
                : mode === "Bulan"
                  ? ID_MONTH_YEAR.format(cursor)
                  : mode === "Minggu"
                    ? weekLabel?.split("-").map((part, index) => (
                      <span
                        key={index}
                        className="font-extrabold font-cromlin-bold"
                      >
                        {part.trim()}
                        {index < title.split("-").length - 1 && <span className="font-poppins font-normal"> - </span>}
                      </span>
                    ))
                    : ID_FULL.format(cursor)
              }
            </div>
            {!isSelectAll &&
              <button
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#c8a96b] bg-gradient-to-l from-[#b8914a] to-[#d5c197] text-black font-semibold px-2"
                onClick={() => setIsSelectAll((v) => !v)}
                aria-label="Pilih semua"
                title="Pilih semua"
              >
                <span className="text-xs">Semua</span>
              </button>
            }
          </div>

          <div className="flex-1 min-h-0 relative overflow-hidden">
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-[#1b1b1b] to-transparent z-10" />

            {!loading && !error && sidebarData.every((g) => g.events.length === 0) ? (
              <div className="text-sm justify-center h-full items-center flex flex-col gap-4">
                <NotFoundIcon />
                <span className="font-semibold font-poppins text-[#d8c59a]">Tidak ada kegiatan</span>
              </div>
            ) : (
              <div className="space-y-4 h-full overflow-auto pr-1 relative z-0">
                <div className="py-2">
                {sidebarData
                  .filter((g) => g.events.length > 0)
                  .map(({ date, events }) => (
                    <div key={date.toISOString()}>
                      <div className="text-[#e8d2a4] font-bold mb-2">
                        {ID_FULL.format(date)}
                      </div>
                      <div className="space-y-3">
                        {events.map((ev) => (
                          <button
                            key={`${ev.id}-${date.toISOString()}`}
                            className="w-full cursor-pointer flex items-center justify-between gap-2 rounded-2xl bg-[#d0b084] text-black px-4 py-3 hover:bg-[#c6a26c] transition"
                            onClick={(e) => {
                              e.stopPropagation()
                              openEventDetail(ev)
                            }}
                          >
                            <span className="font-semibold truncate">
                              {ev.summary || "Tanpa judul"}
                            </span>
                            <ArrowRight />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[#1b1b1b] to-transparent z-10" />
          </div>
        </aside>
      </div>
    </>
  )
}

export default CalendarAgenda