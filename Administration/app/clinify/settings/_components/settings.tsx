'use client'

import useSWR from "swr"
import { useState } from "react"
import { useSession } from "next-auth/react"

const C = {
  main: "#11A4D4",
  light: "#e6f6fc",
  dark: "#0c2a36",
  green: "#10b981",
  red: "#ef4444",
  gray: "#6b7d8f",
}

const fetcher = ([url, token]: [string, string]) =>
  fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
  .then(r => r.json())
  .then(data => data.map((u: any) => ({
    id: String(u.id),
    name: u.email.split("@")[0],
    email: u.email,
    role: u.role,
    is_active: u.is_active,
  })))

// 1. أضيفي initialData للـ props
export default function UserManagement({ initialData = [] }: { initialData: any[] }) {  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ email: "", role: "doctor" })

  const token = session?.user?.accessToken
  const apiUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/users`

// 2. غيري الـ useSWR
const { data: users = [], mutate } = useSWR(
  token ? [apiUrl, token] : null,
  fetcher,
  {
    fallbackData: initialData,   // ← الإضافة الوحيدة
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  }
)

  const createUser = async () => {
    if (!token) return
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: form.email, role: form.role }),
      })
      const newUser = await res.json()
      const mapped = {
        id: String(newUser.id),
        name: newUser.email.split("@")[0],
        email: newUser.email,
        role: newUser.role,
        is_active: newUser.is_active,
      }
      mutate([mapped, ...users], false)
      setOpen(false)
      setForm({ email: "", role: "doctor" })
    } catch (error) {
      console.log("Error creating user:", error)
    }
  }

  const deleteUser = async (id: string) => {
    if (!token) return
    try {
      await fetch(`${apiUrl}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      mutate(users.filter((u: any) => u.id !== id), false)
    } catch (error) {
      console.log("Error deleting user:", error)
    }
  }

  return (
    <div style={{ padding: "2rem", background: "#f8fafb", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "1.5rem",
        background: "#fff",
        borderRadius: 14,
        padding: "1.5rem 2rem",
        border: "1px solid #e1e8ed"
      }}>

        <div style={{ flex: 1 }} />

        <div style={{ textAlign: "center" }}>
          <h1 style={{
            fontSize: 26,
            fontWeight: 800,
            color: C.dark,
            margin: "6px 0 4px",
            fontStyle: "normal",
            letterSpacing: "-0.5px"
          }}>
            Clinify Staff
          </h1>
          <p style={{
            fontSize: 14,
            color: C.gray,
            margin: 0,
            fontStyle: "normal"
          }}>
            Manage your clinic team, roles & access
          </p>
        </div>

        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={() => setOpen(true)}
            style={{
              background: C.main,
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: 10,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "0.9rem",
              whiteSpace: "nowrap"
            }}
          >
            + Add Staff
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #e1e8ed",
        overflow: "hidden"
      }}>

        {/* Header row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "0.5fr 1fr 1fr 1fr 1fr 1fr",
          padding: "12px",
          background: C.light,
          fontWeight: 700,
          color: C.dark,
          fontSize: "0.85rem"
        }}>
          <div>ID</div>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        {/* Rows */}
        {users.map((u: any) => (
          <div
            key={u.id}
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 1fr 1fr 1fr 1fr 1fr",
              padding: "14px",
              borderTop: "1px solid #eef2f5",
              alignItems: "center",
              fontSize: "0.9rem"
            }}
          >
            <div style={{
              color: C.gray,
              fontSize: "0.8rem",
              fontWeight: 600,
              background: "#f1f5f9",
              padding: "2px 8px",
              borderRadius: 6,
              width: "fit-content"
            }}>
              #{u.id}
            </div>

            <div style={{ fontWeight: 600 }}>{u.name}</div>
            <div style={{ color: C.gray }}>{u.email}</div>

            <div>
              <span style={{
                padding: "4px 10px",
                borderRadius: 999,
                background: C.light,
                color: C.main,
                fontSize: "0.75rem",
                fontWeight: 600
              }}>
                {u.role}
              </span>
            </div>

            <div>
              <span style={{
                padding: "4px 10px",
                borderRadius: 999,
                background: u.is_active ? "#dcfce7" : "#fee2e2",
                color: u.is_active ? C.green : C.red,
                fontSize: "0.75rem",
                fontWeight: 700
              }}>
                {u.is_active ? "ACTIVE" : "INACTIVE"}
              </span>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => deleteUser(u.id)}
                style={{
                  border: "1px solid #fee2e2",
                  color: C.red,
                  background: "white",
                  padding: "6px 10px",
                  borderRadius: 8,
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{
            background: "white",
            padding: 20,
            borderRadius: 12,
            width: 400
          }}>
            <h3>Create User</h3>

            <input
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />

            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              style={inputStyle}
            >
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
              <option value="receptionist">Receptionist</option>
            </select>

            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button onClick={createUser} style={btnPrimary}>Create</button>
              <button onClick={() => setOpen(false)} style={btnSecondary}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const inputStyle = {
  width: "100%",
  padding: 10,
  marginTop: 10,
  border: "1px solid #e1e8ed",
  borderRadius: 8,
  boxSizing: "border-box" as const,
}

const btnPrimary = {
  background: "#11A4D4",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: 8,
  flex: 1,
  cursor: "pointer"
}

const btnSecondary = {
  background: "#f1f5f9",
  border: "none",
  padding: "10px",
  borderRadius: 8,
  flex: 1,
  cursor: "pointer"
}