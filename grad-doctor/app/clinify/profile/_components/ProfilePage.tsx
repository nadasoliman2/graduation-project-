"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaUser, FaPhone, FaEnvelope, FaStethoscope, FaGoogle } from "react-icons/fa";
import { useRouter } from "next/navigation";

type WorkingHour = {
  day_of_week: number;
  start_time: string;
  end_time: string;
};

type DoctorProfile = {
  id: number;
  name: string;
  email: string;
  specialization: string;
  bio: string;
  phone: string;
  experience: string;
  image_url: string;
  google_connected: boolean;
  appointments_count: number;
  working_hours: WorkingHour[];
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function ProfilePage({ initialData }: { initialData: DoctorProfile }) {
  const [profile, setProfile] = useState(initialData);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: initialData.name,
    specialization: initialData.specialization,
    // bio: initialData.bio || "",
    phone: initialData.phone || "",
    experience: initialData.experience || "",
    image_url: initialData.image_url || "",
  });

  const initials = profile.name
    .split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  const handleSave = async () => {
    const toastId = toast.loading("Saving...");
    try {
      const res = await fetch("/api/profile/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const d = await res.json();
        toast.error(d.error || "Update failed", { id: toastId });
        return;
      }
      setProfile((prev) => ({ ...prev, ...formData }));
      toast.success("Profile updated!", { id: toastId });
      setEditing(false);
    } catch {
      toast.error("Update failed", { id: toastId });
    }
  };
const router = useRouter();

  return (
    <div className="min-h-[90px] bg-gray-100 p-6">
      <Toaster position="top-center" />

      {/* ── Header ── */}
      <div className="bg-white rounded-2xl shadow p-6 flex items-center gap-5 mb-6">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0"
          style={{ backgroundColor: "#11A4D418", color: "#11A4D4" }}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-extrabold text-gray-800">{profile.name}</h1>
          <p className="text-sm text-gray-400">{profile.specialization}</p>
          <p className="text-sm text-gray-400">{profile.email}</p>
          <div className="flex items-center gap-3 mt-2">
           <span
  onClick={() => router.push("/clinify/calendar")}
  className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 cursor-pointer hover:bg-blue-100 transition"
>
  {profile.appointments_count} appointments
</span>
            {profile.google_connected && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-50 text-green-600 flex items-center gap-1">
                <FaGoogle size={10} /> Google Connected
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => setEditing((prev) => !prev)}
          className="px-4 py-2 text-sm font-semibold border border-gray-200 rounded-lg hover:bg-gray-50 transition flex-shrink-0"
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-2 gap-6">

        {/* ── LEFT: Info or Edit Form ── */}
        <div className="bg-white rounded-2xl shadow p-6">
          {editing ? (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-gray-700 border-b pb-2">Edit Information</h2>
              {[
                { label: "Name", key: "name", icon: <FaUser size={13} /> },
                { label: "Specialization", key: "specialization", icon: <FaStethoscope size={13} /> },
                { label: "Phone", key: "phone", icon: <FaPhone size={13} /> },
                { label: "Experience", key: "experience", icon: null },
                // { label: "Image URL", key: "image_url", icon: null },
              ].map(({ label, key, icon }) => (
                <div key={key} className="space-y-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    {icon} {label}
                  </label>
                  <input
                    className="border border-gray-200 rounded-lg p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-main/20"
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  />
                </div>
              ))}
              {/* <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Bio</label>
                <textarea
                  className="border border-gray-200 rounded-lg p-3 w-full text-sm resize-none focus:outline-none focus:ring-2 focus:ring-main/20"
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              </div> */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setEditing(false)}
                  className="px-5 py-2 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2 bg-main text-white rounded-lg hover:bg-main/90 transition font-semibold text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-gray-700 border-b pb-2">Information</h2>
              {[
                { icon: <FaUser size={13} />, label: "Name", value: profile.name },
                { icon: <FaEnvelope size={13} />, label: "Email", value: profile.email },
                { icon: <FaPhone size={13} />, label: "Phone", value: profile.phone },
                { icon: <FaStethoscope size={13} />, label: "Specialization", value: profile.specialization },
                // { icon: null, label: "Bio", value: profile.bio },
                { icon: null, label: "Experience", value: profile.experience },
              ]
                .filter((r) => r.value)
                .map((row, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ color: "#11A4D4" }}
                    >
                      {row.icon || "·"}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wide text-gray-400 mb-0.5">{row.label}</p>
                      <p className="text-sm text-gray-700">{row.value}</p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* ── RIGHT: Working Hours ── */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-base font-bold text-gray-700 border-b pb-2 mb-4">Working Hours</h2>
          <div className="space-y-1">
            {DAYS.map((day, i) => {
              const wh = profile.working_hours.find((w) => w.day_of_week === i);
              return (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <span className="text-sm font-semibold text-gray-600">{day}</span>
                  {wh ? (
                    <span className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium">
                      {wh.start_time} – {wh.end_time}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-300 px-3 py-1 rounded-full bg-gray-50">Day off</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}