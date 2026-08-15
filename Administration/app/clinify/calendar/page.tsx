import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import CalendarClient from "./_components/calender";

async function getEvents() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) return [];

    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/appointments`, {
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`,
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
  const initialData = await getEvents();
  return <CalendarClient initialData={initialData} />;
}