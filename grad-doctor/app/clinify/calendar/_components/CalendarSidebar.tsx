"use client";

import { useState } from "react";
import type { RefObject } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type CalendarSidebarProps = {
  date: Date;
  setDate: (date: Date) => void;
  calendarRef: RefObject<any>;
  onOpenCreate: () => void;
};

export default function CalendarSidebar({
  date,
  setDate,
  calendarRef,
  onOpenCreate,
}: CalendarSidebarProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | null>(date);

  const handleDateChange = (d: Date | null) => {
    if (!d) return;
    setSelectedDate(d);
    setDate(d);
    if (calendarRef?.current?.getApi) {
      calendarRef.current.getApi().gotoDate(d);
    }
  };

  const email = session?.user?.email || "";
  const name = session?.user?.name || email.split("@")[0] || "Doctor";
  const initials = name.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="w-70 h-[90vh] bg-white shadow-lg rounded-2xl px-4 py-4 flex flex-col gap-3">

      {/* Greeting Card */}
      <button
        onClick={() => router.push("/clinify/profile")}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition text-left"
        style={{ background: "linear-gradient(135deg, #e6f6fc 0%, #f0fafe 100%)", border: "1px solid #d0edf8" }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{ backgroundColor: "#11A4D4", color: "white" }}
        >
          {initials}
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800 leading-tight">{name}</p>
          <p className="text-[11px] text-[#11A4D4] font-medium mt-0.5">Welcome back 👋</p>
        </div>
      </button>

      {/* Create Button */}
      <button
        onClick={onOpenCreate}
        className="w-full py-3 bg-main text-white rounded-xl hover:bg-main/90 transition duration-150 font-semibold shadow-md text-sm"
      >
        + Create New Appointment
      </button>

      <div className="border-t border-gray-100" />

      {/* Mini Calendar */}
      <div className="rounded-xl overflow-hidden flex-1">
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          inline
        />
      </div>

    </div>
  );
}