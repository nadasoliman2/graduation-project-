"use client";

import { useState } from "react";
import type { RefObject } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

type CalendarItem = {
  id: string;
  name: string;
  color: string;
  active: boolean;
};

type CalendarSidebarProps = {
  calendars: CalendarItem[];
  toggleCalendar: (id: string) => void;
  date: Date;
  setDate: (date: Date) => void;
  calendarRef: RefObject<any>;
  loading: boolean;
  onOpenCreate: () => void;
};

export default function CalendarSidebar({
  calendars,
  toggleCalendar,
  date,
  setDate,
  calendarRef,
  loading,
  onOpenCreate,
}: CalendarSidebarProps) {
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(date);

  const handleDateChange = (d: Date | null) => {
    if (!d) return;

    setSelectedDate(d);
    setDate(d);

    if (calendarRef?.current?.getApi) {
      calendarRef.current.getApi().gotoDate(d);
    }
  };

  if (loading) {
    return (
      <div className="w-70 h-[82vh] flex items-center justify-center bg-white shadow-lg rounded-2xl">
        <p>Loading Calendars...</p>
      </div>
    );
  }

  return (
    <div className="w-70 h-[90vh] bg-white shadow-lg rounded-2xl px-4 flex flex-col "> 
      
      <button
        onClick={onOpenCreate}
        className="py-4 mt-2 mb-4 bg-main text-white rounded-lg hover:bg-main/90 transition duration-150 font-semibold shadow-md"
      >
        + Create New Appointment
      </button>

      {/* Mini Calendar */}
      <div className="rounded-xl p-2 overflow-hidden bg-white">
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          inline
        />
      </div>

      {/* Calendars List */}
      <div className="flex flex-col gap-2 mt-2">
        <h4 className="text-main font-semibold mb-1 text-lg">
          My Calendars
        </h4>

        {calendars.map((cal) => (
          <label
            key={cal.id}
            className="flex items-center gap-3 cursor-pointer text-sm hover:bg-gray-100 px-3 py-1.5 rounded-xl transition"
          >
            <input
              type="checkbox"
              checked={cal.active}
              onChange={() => toggleCalendar(cal.id)}
              className="cursor-pointer"
              style={{ accentColor: cal.color }}
            />
            <span
              className="font-bold text-base"
              style={{ color: cal.color }}
            >
              {cal.name}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}