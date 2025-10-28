import React, { createContext, useState, useContext } from 'react';
import type { AgendaItem } from '../types/dto/AgendaItem';

type CalendarContextType = {
  cursor: Date;
  setCursor: React.Dispatch<React.SetStateAction<Date>>;
  selected: Date;
  setSelected: React.Dispatch<React.SetStateAction<Date>>;

  selectedEvent: AgendaItem | null;
  showEventDetail: boolean;
  openEventDetail: (event: AgendaItem) => void;
  closeEventDetail: () => void;

  selectedDayEvents: { date: Date; events: AgendaItem[] } | null;
  showMobileDayPopup: boolean;
  openMobileDayPopup: (date: Date, events: AgendaItem[]) => void;
  closeMobileDayPopup: () => void;
  
  showPicker: boolean;
  setShowPicker: React.Dispatch<React.SetStateAction<boolean>>;
};

const CalendarContext = createContext<CalendarContextType | null>(null);

export const CalendarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursor, setCursor] = useState<Date>(new Date());
  const [selected, setSelected] = useState<Date>(new Date());
  
  const [selectedEvent, setSelectedEvent] = useState<AgendaItem | null>(null);
  const [showEventDetail, setShowEventDetail] = useState(false);

  const [selectedDayEvents, setSelectedDayEvents] = useState<{ date: Date, events: AgendaItem[] } | null>(null);
  const [showMobileDayPopup, setShowMobileDayPopup] = useState(false);

  const [showPicker, setShowPicker] = useState(false);

  const openEventDetail = (event: AgendaItem) => {
    setSelectedEvent(event);
    setShowEventDetail(true);
  };

  const closeEventDetail = () => {
    setShowEventDetail(false);
    setSelectedEvent(null);
  };

  const openMobileDayPopup = (date: Date, events: AgendaItem[]) => {
    setSelectedDayEvents({ date, events });
    setShowMobileDayPopup(true);
  };

  const closeMobileDayPopup = () => {
    setShowMobileDayPopup(false);
    setSelectedDayEvents(null);
  };

  const value = {
    cursor, setCursor,
    selected, setSelected,
    selectedEvent, showEventDetail, openEventDetail, closeEventDetail,
    selectedDayEvents, showMobileDayPopup, openMobileDayPopup, closeMobileDayPopup,
    showPicker, setShowPicker
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error('useCalendar harus digunakan di dalam CalendarProvider');
  }
  return context;
};