"use client";

import { useEffect, useState, useRef } from "react";
import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import CalendarSidebar from "./CalendarSidebar";
import Loading from "../../../Loading";

import Popover from "@mui/material/Popover";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";

import toast, { Toaster } from "react-hot-toast";
import { FaRegCalendarAlt, FaPhone, FaEnvelope, FaStickyNote } from "react-icons/fa";

const DOCTOR_COLORS = [
  "#3B82F6", "#10B981", "#F59E0B", "#EF4444",
  "#8B5CF6", "#EC4899", "#14B8A6", "#F97316",
];

function formatEventDate(start: string, end: string) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const startStr = startDate.toLocaleString("en-US", {
    weekday: "long", month: "long", day: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true,
  });
  const endStr = endDate.toLocaleString("en-US", {
    hour: "numeric", minute: "2-digit", hour12: true,
  });
  return `${startStr} ⋅ ${endStr}`;
}

function convertISOToLocalDatetime(isoString: string): string {
  if (!isoString) return "";
  const date = new Date(isoString);
  const offsetMs = date.getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() - offsetMs);
  return localDate.toISOString().slice(0, 16);
}

function validateForm(editData: {
  patient_name: string;
  patient_phone: string;
  patient_email: string;
  doctor_id: number;
  time: string;
}): boolean {
  if (!editData.patient_name.trim()) { toast.error("Patient name is required"); return false; }
  if (editData.patient_email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editData.patient_email)) { toast.error("Invalid email format"); return false; }
  }
  if (editData.patient_phone) {
    const phoneRegex = /^(\+20|0020|0)?1[0125][0-9]{8}$/;
    if (!phoneRegex.test(editData.patient_phone.replace(/\s/g, ""))) { toast.error("Invalid phone number — e.g. 01012345678"); return false; }
  }
  if (!editData.time) { toast.error("Appointment time is required"); return false; }
  if (new Date(editData.time) < new Date()) { toast.error("Appointment time cannot be in the past"); return false; }
  if (!editData.doctor_id) { toast.error("Please select a doctor"); return false; }
  return true;
}

function EventCard({ info }: { info: any }) {
  const { event } = info;
  const status = event.extendedProps.status;
  const isCancelled = status === "CANCELLED";
  const color = event.extendedProps.color;
  const timeText = event.start
    ? event.start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
    : "";

  return (
    <div style={{
      backgroundColor: isCancelled ? "#f3f4f6" : `${color}18`,
      border: `1.5px solid ${isCancelled ? "#d1d5db" : color}`,
      borderLeft: `4px solid ${isCancelled ? "#9ca3af" : color}`,
      borderRadius: 6, padding: "2px 6px", width: "100%",
      overflow: "hidden", cursor: "pointer",
    }}>
      <div style={{ fontSize: "0.72rem", color: isCancelled ? "#9ca3af" : color, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{timeText}</div>
      <div style={{ fontSize: "0.78rem", color: isCancelled ? "#9ca3af" : "#1e293b", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textDecoration: isCancelled ? "line-through" : "none" }}>{event.title}</div>
      {isCancelled && <div style={{ fontSize: "0.65rem", color: "#ef4444", fontWeight: 700, letterSpacing: "0.03em" }}>CANCELLED</div>}
    </div>
  );
}

type PopupEventType = {
  appointmentId: number;
  title: string;
  start: string;
  end: string;
  doctor: string;
  doctorId: number;
  patient: string;
  patientPhone: string;
  patientEmail: string;
  color: string;
  notes?: string;
  status: string;
};

type DoctorCalendar = {
  id: string;
  name: string;
  color: string;
  active: boolean;
};

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function CalendarPage({ initialData = [] }: { initialData: any[] }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const calendarRef = useRef<any>(null);

  const [mounted, setMounted] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [allEvents, setAllEvents] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [calendars, setCalendars] = useState<DoctorCalendar[]>([]);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<PopupEventType | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [editData, setEditData] = useState({
    patient_name: "",
    patient_phone: "",
    patient_email: "",
    doctor_id: 0,
    time: "",
    notes: "",
    status: "",
  });

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  const { data: rawData } = useSWR(
    session ? "/api/calendar/all-events" : null,
    fetcher,
    { fallbackData: initialData, revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  useEffect(() => {
    if (!rawData || !Array.isArray(rawData)) return;

    const doctorMap = new Map<number, { name: string; color: string }>();
    rawData.forEach((appt: any) => {
      if (!doctorMap.has(appt.doctor_id)) {
        const colorIndex = doctorMap.size % DOCTOR_COLORS.length;
        doctorMap.set(appt.doctor_id, { name: appt.doctor_name, color: DOCTOR_COLORS[colorIndex] });
      }
    });

    const initialCalendars: DoctorCalendar[] = Array.from(doctorMap.entries()).map(
      ([id, { name, color }]) => ({ id: String(id), name, color, active: true })
    );
    setCalendars(initialCalendars);

    const fullCalEvents = rawData.map((appt: any) => {
      const color = doctorMap.get(appt.doctor_id)?.color || "#3B82F6";
      return {
        id: String(appt.id),
        title: appt.patient_name,
        start: appt.start_time,
        end: appt.end_time,
        backgroundColor: "transparent",
        borderColor: "transparent",
        textColor: "#1e293b",
        extendedProps: {
          appointmentId: appt.id,
          doctor: appt.doctor_name,
          doctorId: appt.doctor_id,
          patient: appt.patient_name,
          patientPhone: appt.patient_phone,
          patientEmail: appt.patient_email,
          notes: appt.notes,
          status: appt.status,
          color,
        },
      };
    });

    setAllEvents(fullCalEvents);
    setEvents(fullCalEvents);
  }, [rawData]);

  const toggleCalendar = (id: string) => {
    const updated = calendars.map((cal) => cal.id === id ? { ...cal, active: !cal.active } : cal);
    setCalendars(updated);
    setEvents(allEvents.filter((ev) =>
      updated.some((cal) => cal.id === String(ev.extendedProps.doctorId) && cal.active)
    ));
  };

 const handleDelete = async (event: PopupEventType) => {
  if (!event) return;

  try {
    const res = await fetch("/api/calendar/delete-event", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        appointment_id: event.appointmentId,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Cancel failed");
    }

    setAllEvents((prev) =>
      prev.filter((e) => e.id !== String(event.appointmentId))
    );

    setEvents((prev) =>
      prev.filter((e) => e.id !== String(event.appointmentId))
    );

    toast.success("Appointment cancelled");
    setAnchorEl(null);
    setSelectedEvent(null);
  } catch (err: any) {
    toast.error(err.message || "Cancel failed");
  }
};
  const openCreateModal = () => {
    const now = new Date();
    setEditData({
      patient_name: "",
      patient_phone: "",
      patient_email: "",
      doctor_id: calendars[0]?.id ? Number(calendars[0].id) : 0,
      time: convertISOToLocalDatetime(now.toISOString()),
      notes: "",
      status: "SCHEDULED",
    });
    setShowEdit(false);
    setShowCreate(true);
  };

  const handleEdit = (event: PopupEventType) => {
    setEditData({
      patient_name: event.patient,
      patient_phone: event.patientPhone,
      patient_email: event.patientEmail,
      doctor_id: event.doctorId,
      time: convertISOToLocalDatetime(event.start),
      notes: event.notes || "",
      status: event.status,
    });
    setAnchorEl(null);
    setShowCreate(false);
    setShowEdit(true);
  };

  const handleCreate = async () => {
    if (!validateForm(editData)) return;
    const toastId = toast.loading("Creating...");
    try {
      const res = await fetch("/api/calendar/create-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctor_id: editData.doctor_id,
          patient_name: editData.patient_name,
          patient_phone: editData.patient_phone,
          patient_email: editData.patient_email,
          time: new Date(editData.time).toISOString(),
          notes: editData.notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Creation failed.", { id: toastId }); return; }
      const color = calendars.find((c) => c.id === String(editData.doctor_id))?.color || "#3B82F6";
      const newEv = {
        id: String(data.id),
        title: data.patient_name,
        start: data.start_time,
        end: data.end_time,
        backgroundColor: "transparent",
        borderColor: "transparent",
        textColor: "#1e293b",
        extendedProps: {
          appointmentId: data.id,
          doctor: data.doctor_name,
          doctorId: data.doctor_id,
          patient: data.patient_name,
          patientPhone: data.patient_phone,
          patientEmail: data.patient_email,
          notes: data.notes,
          status: data.status,
          color,
        },
      };
      setAllEvents((prev) => [...prev, newEv]);
      setEvents((prev) => [...prev, newEv]);
      toast.success("Appointment created!", { id: toastId });
      setShowCreate(false);
    } catch {
      toast.error("Creation failed.", { id: toastId });
    }
  };

  const handleUpdate = async () => {
    if (!selectedEvent) return;
    const toastId = toast.loading("Updating...");
    try {
      const originalTime = convertISOToLocalDatetime(selectedEvent.start);
      if (editData.time !== originalTime) {
        const resReschedule = await fetch(`/api/calendar/update-event`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ time: new Date(editData.time).toISOString(),
              appointment_id: selectedEvent.appointmentId,

           }),
        });
        if (!resReschedule.ok) {
          const d = await resReschedule.json();
          toast.error(d.error || "Reschedule failed", { id: toastId });
          return;
        }
      }

      if (editData.status && editData.status !== selectedEvent.status) {
        const resStatus = await fetch(`/api/calendar/update-status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: editData.status,
            appointment_id: selectedEvent.appointmentId
           }),
        });
        if (!resStatus.ok) {
          const d = await resStatus.json();
          toast.error(d.error || "Status update failed", { id: toastId });
          return;
        }
      }

      const newTime = new Date(editData.time).toISOString();
      const update = (prev: any[]) =>
        prev.map((ev) =>
          ev.id === String(selectedEvent.appointmentId)
            ? { ...ev, start: newTime, extendedProps: { ...ev.extendedProps, status: editData.status || selectedEvent.status } }
            : ev
        );
      setAllEvents(update);
      setEvents(update);
      toast.success("Appointment updated", { id: toastId });
      setShowEdit(false);
      setSelectedEvent(null);
    } catch {
      toast.error("Update failed", { id: toastId });
    }
  };

  const handleStatusChange = async (event: PopupEventType, newStatus: string) => {
    const toastId = toast.loading("Updating status...");
    try {
      const res = await fetch(`/api/calendar/update-status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Failed", { id: toastId }); return; }
      const update = (prev: any[]) =>
        prev.map((ev) =>
          ev.id === String(event.appointmentId)
            ? { ...ev, extendedProps: { ...ev.extendedProps, status: data.status } }
            : ev
        );
      setAllEvents(update);
      setEvents(update);
      setSelectedEvent((prev) => prev ? { ...prev, status: data.status } : prev);
      toast.success("Status updated", { id: toastId });
    } catch {
      toast.error("Failed", { id: toastId });
    }
  };

  if (!mounted) return null;
  if (status === "loading") return <Loading />;
  if (!session) return null;

  return (
    <div className="antialiased min-h-[90px] bg-gray-100">
      <Toaster position="top-center" />

      <style>{`
        .fc .fc-daygrid-event { background: transparent !important; border: none !important; padding: 1px 2px !important; }
        .fc .fc-daygrid-event-harness { margin-bottom: 2px !important; }
        .fc .fc-day-today { background: #eff6ff !important; }
        .fc .fc-day-today .fc-daygrid-day-number { background: #11A4D4; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-weight: 700; }
        .fc-theme-standard th { border: none !important; padding: 10px 0 !important; font-size: 0.8rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
        .fc-theme-standard td, .fc-theme-standard .fc-scrollgrid { border-color: #f1f5f9 !important; }
        .fc .fc-toolbar-title { font-size: 1.2rem !important; font-weight: 800 !important; color: #0f172a !important; }
        .fc .fc-button { background: white !important; border: 1px solid #e2e8f0 !important; color: #475569 !important; font-weight: 600 !important; font-size: 0.8rem !important; border-radius: 8px !important; padding: 6px 14px !important; box-shadow: none !important; }
        .fc .fc-button:hover { background: #f8fafc !important; border-color: #cbd5e1 !important; }
        .fc .fc-button-active, .fc .fc-button-primary:not(:disabled).fc-button-active { background: #11A4D4 !important; border-color: #11A4D4 !important; color: white !important; }
        .fc .fc-daygrid-day-number { font-size: 0.85rem; font-weight: 600; color: #11A4D4; padding: 6px 8px; }
      `}</style>

      <div className="flex gap-3 p-2">
        <CalendarSidebar
          date={currentDate}
          setDate={setCurrentDate}
          calendarRef={calendarRef}
          onOpenCreate={openCreateModal}
        />

        <div className="flex-1 bg-white rounded-xl shadow p-4 relative">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek" }}
            height="85vh"
            events={events}
            eventTimeFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
            eventContent={(info) => <EventCard info={info} />}
            eventClick={(info) => {
              const ep = info.event.extendedProps;
              const ev: PopupEventType = {
                appointmentId: ep.appointmentId,
                title: info.event.title,
                start: info.event.start?.toISOString() || "",
                end: info.event.end?.toISOString() || "",
                doctor: ep.doctor, doctorId: ep.doctorId,
                patient: ep.patient, patientPhone: ep.patientPhone, patientEmail: ep.patientEmail,
                color: ep.color, notes: ep.notes, status: ep.status,
              };
              setSelectedEvent(ev);
              setEditData({
                patient_name: ev.patient, patient_phone: ev.patientPhone, patient_email: ev.patientEmail,
                doctor_id: ev.doctorId, time: convertISOToLocalDatetime(ev.start),
                notes: ev.notes || "", status: ev.status,
              });
              setAnchorEl(info.jsEvent.currentTarget as HTMLElement);
            }}
          />

          {selectedEvent && (
            <Popover
              open={Boolean(anchorEl)}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: "center", horizontal: "left" }}
              transformOrigin={{ vertical: "center", horizontal: "left" }}
              slotProps={{ paper: { sx: { borderRadius: "12px", border: "0.5px solid", borderColor: "divider", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", width: 320, overflow: "hidden" } } }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2 p-3.5 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
                    style={{
                      backgroundColor: selectedEvent.status === "CANCELLED" ? "#f3f4f6" : `${selectedEvent.color}18`,
                      color: selectedEvent.status === "CANCELLED" ? "#9ca3af" : selectedEvent.color,
                    }}
                  >
                    {selectedEvent.patient.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight" style={{ textDecoration: selectedEvent.status === "CANCELLED" ? "line-through" : "none", color: selectedEvent.status === "CANCELLED" ? "#9ca3af" : "#0f172a" }}>
                      {selectedEvent.patient}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{selectedEvent.doctor}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
                {selectedEvent.status !== "CANCELLED" && (
  <>
    <IconButton
      size="small"
      onClick={() => handleEdit(selectedEvent)}
      sx={{ width: 30, height: 30, borderRadius: "8px", border: "0.5px solid", borderColor: "divider" }}
    >
      <EditIcon sx={{ fontSize: 15 }} />
    </IconButton>

    <IconButton
      size="small"
      onClick={() => handleDelete(selectedEvent)}
      sx={{
        width: 30,
        height: 30,
        borderRadius: "8px",
        border: "0.5px solid",
        borderColor: "divider",
        "&:hover": { background: "#FEE2E2", color: "#DC2626", borderColor: "#F09595" }
      }}
    >
      <DeleteIcon sx={{ fontSize: 15 }} />
    </IconButton>
  </>
)}
               
                  <IconButton size="small" onClick={() => setAnchorEl(null)} sx={{ width: 30, height: 30, borderRadius: "8px" }}>
                    <CloseIcon sx={{ fontSize: 15 }} />
                  </IconButton>
                </div>
              </div>

              {/* Body */}
              <div className="p-3.5 space-y-2.5">
                {[
                  { icon: <FaRegCalendarAlt size={13} />, label: "Date & time", value: formatEventDate(selectedEvent.start, selectedEvent.end) },
                  selectedEvent.patientPhone && { icon: <FaPhone size={13} />, label: "Phone", value: selectedEvent.patientPhone },
                  selectedEvent.patientEmail && { icon: <FaEnvelope size={13} />, label: "Email", value: selectedEvent.patientEmail },
                  selectedEvent.notes && selectedEvent.notes !== "non" && { icon: <FaStickyNote size={13} />, label: "Notes", value: selectedEvent.notes },
                ].filter(Boolean).map((row: any, i: number) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0" style={{ color: selectedEvent.status === "CANCELLED" ? "#9ca3af" : selectedEvent.color }}>
                      {row.icon}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wide text-gray-400 mb-0.5">{row.label}</p>
                      <p className="text-[13px] text-gray-700 leading-snug">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-3.5 py-2.5 border-t border-gray-100">
                <select
                  value={selectedEvent.status}
                  onChange={(e) => handleStatusChange(selectedEvent, e.target.value)}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer outline-none appearance-none"
                  style={{
                    backgroundColor: selectedEvent.status === "CANCELLED" ? "#FEE2E2" : selectedEvent.status === "COMPLETED" ? "#DBEAFE" : "#D1FAE5",
                    color: selectedEvent.status === "CANCELLED" ? "#DC2626" : selectedEvent.status === "COMPLETED" ? "#1D4ED8" : "#065F46",
                  }}
                >
                  <option value="SCHEDULED">SCHEDULED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
                <span className="text-[12px] text-gray-300">#{selectedEvent.appointmentId}</span>
              </div>
            </Popover>
          )}

          {(showEdit || showCreate) && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white p-6 w-96 rounded-xl shadow-2xl space-y-4">
                <h2 className="text-xl font-extrabold text-gray-800 border-b pb-2">
                  {showEdit ? "Edit Appointment" : "Create New Appointment"}
                </h2>

                {/* Patient info — Create only */}
                {showCreate && (
                  <>
                    <input
                      className="border border-gray-300 rounded-lg p-3 w-full"
                      placeholder="Patient Name *"
                      value={editData.patient_name}
                      onChange={(e) => setEditData({ ...editData, patient_name: e.target.value })}
                    />
                    <input
                      className="border border-gray-300 rounded-lg p-3 w-full"
                      placeholder="Patient Phone — e.g. 01012345678"
                      value={editData.patient_phone}
                      onChange={(e) => setEditData({ ...editData, patient_phone: e.target.value })}
                    />
                    <input
                      className="border border-gray-300 rounded-lg p-3 w-full"
                      placeholder="Patient Email"
                      type="email"
                      value={editData.patient_email}
                      onChange={(e) => setEditData({ ...editData, patient_email: e.target.value })}
                    />
                    <select
                      className="border border-gray-300 rounded-lg p-3 w-full bg-white"
                      value={editData.doctor_id}
                      onChange={(e) => setEditData({ ...editData, doctor_id: Number(e.target.value) })}
                    >
                      {/* <option value={0} disabled>Select doctor</option> */}
                      {calendars.map((cal) => (
                        <option key={cal.id} value={cal.id}>{cal.name}</option>
                      ))}
                    </select>
                  </>
                )}

                {/* Patient info readonly — Edit only */}
                {showEdit && (
                  <div className="bg-gray-50 rounded-xl p-3 space-y-1.5">
                    <p className="text-sm font-semibold text-gray-800">{editData.patient_name}</p>
                    {editData.patient_phone && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <FaPhone size={11} />
                        <span>{editData.patient_phone}</span>
                      </div>
                    )}
                    {editData.patient_email && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <FaEnvelope size={11} />
                        <span>{editData.patient_email}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Appointment Time *</label>
                  <input
                    type="datetime-local"
                    className="border border-gray-300 rounded-lg p-3 w-full"
                    value={editData.time}
                    onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                  />
                </div>

                {showEdit && (
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select
                      className="border border-gray-300 rounded-lg p-3 w-full bg-white"
                      value={editData.status}
                      onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                    >
                      <option value="SCHEDULED">SCHEDULED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                )}

                <textarea
                  className="border border-gray-300 rounded-lg p-3 w-full resize-none"
                  placeholder="Notes"
                  rows={2}
                  value={editData.notes}
                  onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                />

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => { setShowEdit(false); setShowCreate(false); setSelectedEvent(null); }}
                    className="px-5 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={showEdit ? handleUpdate : handleCreate}
                    className="px-5 py-2 bg-main text-white rounded-lg hover:bg-main/90 transition font-semibold"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}