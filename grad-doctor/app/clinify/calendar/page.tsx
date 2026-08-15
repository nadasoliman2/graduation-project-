import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import CalendarPage from "./_components/calendarPage";

async function getAppointments() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) return [];

    const res = await fetch(`https://smart-clinic-system-production-a856.up.railway.app/doctor/appointments`, {
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return [];

    return await res.json();
  } catch {
    return [];
  }
}

export default async function Page() {
  const initialData = await getAppointments();
  return <CalendarPage initialData={initialData} />;
}