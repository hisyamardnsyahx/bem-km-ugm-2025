const ID = new Intl.DateTimeFormat("id-ID", { day: "numeric" })
const ID_WEEKDAY = new Intl.DateTimeFormat("id-ID", { weekday: "long" })
const ID_WEEKDAY_SHORT = new Intl.DateTimeFormat("id-ID", { weekday: "short" })
const ID_FULL = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
})
const ID_MONTH_YEAR = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" })
const ID_MONTH = new Intl.DateTimeFormat("id-ID", { month: "long" })

export {
  ID,
  ID_WEEKDAY,
  ID_WEEKDAY_SHORT,
  ID_FULL,
  ID_MONTH_YEAR,
  ID_MONTH,
}
