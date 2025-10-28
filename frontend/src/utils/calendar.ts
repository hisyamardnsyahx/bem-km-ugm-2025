
export const startOfDay = (d: Date) => {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}
export const endOfDay = (d: Date) => {
  const x = new Date(d)
  x.setHours(23, 59, 59, 999)
  return x
}
export const addDays = (d: Date, days: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + days)
  return x
}
export const startOfWeek = (d: Date) => {
  const x = new Date(d)
  const day = (x.getDay() + 6) % 7
  x.setDate(x.getDate() - day)
  return startOfDay(x)
}
export const endOfWeek = (d: Date) => {
  return endOfDay(addDays(startOfWeek(d), 6))
}
export const startOfMonth = (d: Date) => {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}
export const endOfMonth = (d: Date) => {
  return endOfDay(new Date(d.getFullYear(), d.getMonth() + 1, 0))
}
export const addMonths = (d: Date, n: number) => {
  return new Date(d.getFullYear(), d.getMonth() + n, d.getDate())
}
export const addWeeks = (d: Date, n: number) => {
  return addDays(d, n * 7)
}
export const isSameDay = (a: Date, b: Date) => {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}
export const inRange = (day: Date, start: Date, end: Date) => {
  return (
    startOfDay(day).getTime() >= startOfDay(start).getTime() && startOfDay(day).getTime() <= startOfDay(end).getTime()
  )
}

export const convertUTCToLocalTimezone = (utcDateString: Date) => {
  const date = new Date(utcDateString);

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const seconds = date.getUTCSeconds();

  return new Date(year, month, day, hours, minutes, seconds);
};