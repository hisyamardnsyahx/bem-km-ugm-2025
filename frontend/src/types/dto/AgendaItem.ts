export type AgendaItem = {
    id: string
    summary: string
    startDate: Date
    endDate: Date | null
    description: string | null
    location: string | null
}

export type AgendaSync = {
    access_token: string,
    start_date: string,
    end_date: string,
    calendarId: string
}

export interface AgendaSyncResponse {
    status: string;
    message: string
}

export interface CalendarList {
    id: string;
    summary: string;
}